package lat.calc.app

import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.material3.Button
import androidx.compose.material3.Text

@Preview(showBackground = true)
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
        Text("Menu")
    }
}

@Composable
fun HistoryButton() {
    Button(onClick = { /* open the History */ }) {
        Text("History")
    }
}