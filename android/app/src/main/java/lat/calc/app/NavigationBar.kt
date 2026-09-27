package lat.calc.app

import androidx.compose.material3.Button
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable

@Composable
fun NavigationBar() {
    Column() {
        MenuButton()
        HistoryButton()
    }
}

@Composable
fun MenuButton() {
    Button(onClick = { /* open the Menu */ }) {
    }
}

@Composable
fun HistoryButton() {
    Button(onClick = { /* open the History */ }) {
    }
}