package lat.calc.app

/**
 * CalculatorWidgetProvider.kt
 *
 * An Android Home Screen AppWidgetProvider for CALC.
 *
 * How Android App Widgets Work:
 * 1. Widgets run in the home screen Launcher process, not inside React Native.
 * 2. They display UI using `RemoteViews`, which inflates a specific XML layout.
 * 3. Interactions (taps) trigger a `PendingIntent`, which broadcasts back to this
 *    `AppWidgetProvider.onReceive` method.
 * 4. We evaluate the expression natively in Kotlin and immediately push updated
 *    `RemoteViews` to the launcher via `AppWidgetManager`.
 */

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.os.Build
import android.widget.RemoteViews
import java.text.DecimalFormat
import java.util.Stack

class CalculatorWidgetProvider : AppWidgetProvider() {

    companion object {
        const val ACTION_KEY_PRESS = "lat.calc.app.ACTION_WIDGET_KEY"
        const val EXTRA_KEY = "key"

        private const val PREFS_NAME = "calc_widget_prefs"
        private const val KEY_EXPRESSION = "expression"
        private const val KEY_RESULT = "result"
        private const val KEY_HAS_RESOLVED = "has_resolved"

        // Map of button ID to key value
        private val BUTTON_MAP = mapOf(
            R.id.btn_0 to "0",
            R.id.btn_1 to "1",
            R.id.btn_2 to "2",
            R.id.btn_3 to "3",
            R.id.btn_4 to "4",
            R.id.btn_5 to "5",
            R.id.btn_6 to "6",
            R.id.btn_7 to "7",
            R.id.btn_8 to "8",
            R.id.btn_9 to "9",
            R.id.btn_dot to ".",
            R.id.btn_add to "+",
            R.id.btn_sub to "-",
            R.id.btn_mul to "*",
            R.id.btn_div to "/",
            R.id.btn_open_paren to "(",
            R.id.btn_close_paren to ")",
            R.id.btn_ac to "AC",
            R.id.btn_c to "C",
            R.id.btn_eq to "="
        )
    }

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        // Called when a new widget is placed on the home screen
        for (appWidgetId in appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId)
        }
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)

        if (intent.action == ACTION_KEY_PRESS) {
            val key = intent.getStringExtra(EXTRA_KEY) ?: return
            handleKeyPress(context, key)

            // Notify all active widgets to update their display
            val appWidgetManager = AppWidgetManager.getInstance(context)
            val thisWidget = ComponentName(context, CalculatorWidgetProvider::class.java)
            val allWidgetIds = appWidgetManager.getAppWidgetIds(thisWidget)
            for (widgetId in allWidgetIds) {
                updateAppWidget(context, appWidgetManager, widgetId)
            }
        }
    }

    /**
     * Handles key input and updates calculation state in SharedPreferences.
     */
    private fun handleKeyPress(context: Context, key: String) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        var expression = prefs.getString(KEY_EXPRESSION, "") ?: ""
        var result = prefs.getString(KEY_RESULT, "0") ?: "0"
        var hasResolved = prefs.getBoolean(KEY_HAS_RESOLVED, false)

        when (key) {
            "AC" -> {
                expression = ""
                result = "0"
                hasResolved = false
            }
            "C" -> {
                if (expression.isNotEmpty()) {
                    expression = expression.dropLast(1)
                    result = calculatePreview(expression)
                } else {
                    result = "0"
                }
                hasResolved = false
            }
            "=" -> {
                if (expression.isNotEmpty()) {
                    try {
                        val computed = evaluate(expression)
                        result = formatNumber(computed)
                        hasResolved = true
                    } catch (e: Exception) {
                        result = "Error"
                    }
                }
            }
            else -> {
                // If user just got a result and enters a new number, start a new calculation
                val isOperator = key in listOf("+", "-", "*", "/")
                if (hasResolved) {
                    hasResolved = false
                    expression = if (isOperator) result + key else key
                } else {
                    expression += key
                }
                result = calculatePreview(expression)
            }
        }

        prefs.edit()
            .putString(KEY_EXPRESSION, expression)
            .putString(KEY_RESULT, result)
            .putBoolean(KEY_HAS_RESOLVED, hasResolved)
            .apply()
    }

    /**
     * Attempts to calculate a live preview of the expression without throwing errors.
     */
    private fun calculatePreview(expr: String): String {
        return try {
            val res = evaluate(expr)
            formatNumber(res)
        } catch (e: Exception) {
            // Expression is currently incomplete (e.g. "12+"), so maintain preview
            ""
        }
    }

    /**
     * Builds RemoteViews and attaches click intents to all buttons.
     */
    private fun updateAppWidget(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int
    ) {
        val views = RemoteViews(context.packageName, R.layout.calculator_widget)
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

        val expression = prefs.getString(KEY_EXPRESSION, "") ?: ""
        val result = prefs.getString(KEY_RESULT, "0") ?: "0"

        // Display nicely formatted symbols: * -> ×, / -> ÷
        val displayExpression = expression
            .replace("*", "×")
            .replace("/", "÷")

        views.setTextViewText(R.id.txt_expression, displayExpression)
        views.setTextViewText(R.id.txt_result, if (result.isEmpty()) "0" else result)

        // Setup PendingIntents for every calculator button
        for ((buttonId, keyVal) in BUTTON_MAP) {
            val intent = Intent(context, CalculatorWidgetProvider::class.java).apply {
                action = ACTION_KEY_PRESS
                putExtra(EXTRA_KEY, keyVal)
            }
            val flags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            val pendingIntent = PendingIntent.getBroadcast(
                context,
                buttonId,
                intent,
                flags
            )
            views.setOnClickPendingIntent(buttonId, pendingIntent)
        }

        // Setup click intent to launch the full CALC application
        val launchIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
        if (launchIntent != null) {
            launchIntent.flags = Intent.FLAG_ACTIVITY_NEW_TASK
            val openAppPendingIntent = PendingIntent.getActivity(
                context,
                0,
                launchIntent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            views.setOnClickPendingIntent(R.id.btn_open_app, openAppPendingIntent)
        }

        appWidgetManager.updateAppWidget(appWidgetId, views)
    }

    /**
     * Clean mathematical expression evaluator (Shunting-yard algorithm).
     * Evaluates standard arithmetic expressions with +, -, *, /, and parentheses.
     */
    private fun evaluate(expression: String): Double {
        if (expression.isBlank()) return 0.0

        val sanitized = expression
            .replace("×", "*")
            .replace("÷", "/")
            .replace(" ", "")

        val tokens = tokenize(sanitized)
        return evaluateTokens(tokens)
    }

    private fun tokenize(expr: String): List<String> {
        val tokens = mutableListOf<String>()
        var i = 0
        while (i < expr.length) {
            val ch = expr[i]
            when {
                ch.isDigit() || ch == '.' -> {
                    val sb = StringBuilder()
                    while (i < expr.length && (expr[i].isDigit() || expr[i] == '.')) {
                        sb.append(expr[i])
                        i++
                    }
                    tokens.add(sb.toString())
                    continue
                }
                ch == '+' || ch == '*' || ch == '/' || ch == '(' || ch == ')' -> {
                    tokens.add(ch.toString())
                }
                ch == '-' -> {
                    // Check if '-' is a negative sign or subtraction operator
                    val isUnary = tokens.isEmpty() || tokens.last() in listOf("+", "-", "*", "/", "(")
                    if (isUnary) {
                        val sb = StringBuilder("-")
                        i++
                        while (i < expr.length && (expr[i].isDigit() || expr[i] == '.')) {
                            sb.append(expr[i])
                            i++
                        }
                        tokens.add(sb.toString())
                        continue
                    } else {
                        tokens.add("-")
                    }
                }
            }
            i++
        }
        return tokens
    }

    private fun evaluateTokens(tokens: List<String>): Double {
        val values = Stack<Double>()
        val ops = Stack<Char>()

        fun applyOp(op: Char, b: Double, a: Double): Double {
            return when (op) {
                '+' -> a + b
                '-' -> a - b
                '*' -> a * b
                '/' -> {
                    if (b == 0.0) throw ArithmeticException("Division by zero")
                    a / b
                }
                else -> 0.0
            }
        }

        fun precedence(op: Char): Int {
            return when (op) {
                '+', '-' -> 1
                '*', '/' -> 2
                else -> 0
            }
        }

        var i = 0
        while (i < tokens.size) {
            val token = tokens[i]
            val num = token.toDoubleOrNull()
            if (num != null) {
                values.push(num)
            } else if (token == "(") {
                ops.push('(')
            } else if (token == ")") {
                while (ops.isNotEmpty() && ops.peek() != '(') {
                    if (values.size < 2) throw IllegalArgumentException("Malformed expression")
                    values.push(applyOp(ops.pop(), values.pop(), values.pop()))
                }
                if (ops.isNotEmpty()) ops.pop() // Discard '('
            } else if (token.length == 1 && token[0] in listOf('+', '-', '*', '/')) {
                val op = token[0]
                while (ops.isNotEmpty() && precedence(ops.peek()) >= precedence(op)) {
                    if (values.size < 2) throw IllegalArgumentException("Malformed expression")
                    values.push(applyOp(ops.pop(), values.pop(), values.pop()))
                }
                ops.push(op)
            }
            i++
        }

        while (ops.isNotEmpty()) {
            if (values.size < 2) throw IllegalArgumentException("Malformed expression")
            values.push(applyOp(ops.pop(), values.pop(), values.pop()))
        }

        return if (values.isNotEmpty()) values.pop() else 0.0
    }

    /**
     * Formats decimal numbers to remove trailing '.0' when whole numbers.
     */
    private fun formatNumber(value: Double): String {
        return if (value == value.toLong().toDouble() && !value.isInfinite()) {
            value.toLong().toString()
        } else {
            val df = DecimalFormat("#.########")
            df.format(value)
        }
    }
}

