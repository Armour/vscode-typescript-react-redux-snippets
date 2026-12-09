# VSCode-Typescript-React-Redux-Snippets

[![CI](https://github.com/Armour/vscode-typescript-react-redux-snippets/actions/workflows/ci.yml/badge.svg)](https://github.com/Armour/vscode-typescript-react-redux-snippets/actions/workflows/ci.yml)
[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/chong.vscode-typescript-react-redux-snippets?style=flat)](https://marketplace.visualstudio.com/items?itemName=chong.vscode-typescript-react-redux-snippets)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat)](http://makeapullrequest.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Template from jarvis](https://img.shields.io/badge/Hi-Jarvis-ff69b4.svg)](https://github.com/Armour/Jarvis)

TypeScript, React (Hooks & Class), and Redux Toolkit snippets for VS Code.

## Modern React Hooks & Redux Toolkit Snippets

| Prefix | Description |
|---|---|
| `_tsrfc` | Typed React functional component (`React.FC<Props>`) |
| `_tsrfcrtk` | React functional component with `useAppSelector` & `useAppDispatch` |
| `_tsrfci` | React functional component with `react-i18next` `useTranslation` hook |
| `_us` | Typed `useState<Type>(initialValue)` |
| `_ue` | `useEffect(() => {}, [])` |
| `_uec` | `useEffect` with cleanup return function |
| `_ur` | Typed `useRef<HTMLDivElement>(null)` |
| `_um` | `useMemo(() => compute(), [])` |
| `_ucb` | `useCallback(() => {}, [])` |
| `_rtks` | Typed Redux Toolkit `createSlice` with `PayloadAction` |
| `_rtkt` | Typed Redux Toolkit `createAsyncThunk` |
| `_rtkstore` | Typed Redux Toolkit `configureStore` + `RootState` / `AppDispatch` hooks |

## Legacy Class Component & Lifecycle Snippets

| Prefix | Description |
|---|---|
| `_tsr` | Basic TypeScript React class component |
| `_tsrr` | React class component connected with `connect()` |
| `_tsrri` | React class component with `connect()` & `react-i18next` |
| `_con` | Class `constructor` |
| `_cdm` / `_cdup` / `_cwun` | `componentDidMount` / `componentDidUpdate` / `componentWillUnmount` |
| `_scup` | `shouldComponentUpdate` |
| `_cwm` / `_cwr` / `_cwup` | Legacy `componentWill*` lifecycles |

## Install

Launch VS Code Quick Open (`⌘+P` / `Ctrl+P`), paste the following command, and press enter:

```bash
ext install chong.vscode-typescript-react-redux-snippets
```

## Development & Validation

```bash
yarn install
yarn test
```

## Used projects

* [Armour/express-webpack-react-redux-typescript-boilerplate](https://github.com/Armour/express-webpack-react-redux-typescript-boilerplate)

## Contributing

See [CONTRIBUTING.md](https://github.com/Armour/vscode-typescript-react-redux-snippets/blob/master/.github/CONTRIBUTING.md)

## License

[MIT License](https://github.com/Armour/vscode-typescript-react-redux-snippets/blob/master/LICENSE)
