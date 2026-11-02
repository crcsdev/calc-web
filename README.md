# Development with React Native

## To Remove the 'index' bar on the top:

Add `screenOptions={{ headerShown: false }}` to the `<Stack />` tag on the _layout.tsx file.

## Expo usefull comands:

`npx expo install` - To install expo modules.

## Git usefull commands:

`git switch -c <branch_name>` - To create a new branch and switch to.
`git push -u origin <branch_name>` - To push the new branch to remote.
`git branch -d <branch_name>`- To delete a local branch.
`git push origin --delete <branch_name>`- To delete a remote branch.

## Standart Design:

`Appearance`- To get and apply the colorScheme preferred.
`StatusBar` - Update the color with the font color.

## React Native Modules

`babel-plugin-module-resover` - To use path alias: Install and add the alias and paths on the `tsconfig.json`file.
`lucide-react-native` - To use svg icons: Install and import the needed svg component to use.
`react-native-safe-area-context` - To preserve the statusbar and navbar: Install, import `SafeAreaView` and use as a component.