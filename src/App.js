import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter';
import Timer from './components/Timer';
import Context from './components/Context';
import Focusinput from './components/Focusinput';
import Todos from './components/Todos';
import CallBack from './components/CallBack';
import SubmissionForm from './components/Forms/SubmissionForm';
import LoginForm from './components/Usuage/LoginForm';
import ShoppingCart from './components/Usuage/ShoppingCart';
import ThemeApp from './components/Usuage/ThemeApp';
import FetchAPI from './components/Hooks/FetchAPI';
import SearchQuery from './components/Hooks/SearchQuery';
import TodoAPI from './components/Hooks/TodoAPI';


function App() {
  return (
    <div className="App">
     {/*} <Counter />
      <Timer />
      <Context />
      <Focusinput /> 
      <CallBack /> 
      <SubmissionForm /> 
      <h1>React Hooks Examples</h1>
            
            <section>
                <h2>1. useState - Login Form</h2>
                <LoginForm />
            </section>
            
            <section>
                <h2>2. useEffect - Shopping Cart</h2>
                <ShoppingCart />
            </section>
            
            <section>
                <h2>3. useContext - Theme Switching</h2>
                <ThemeApp />
            </section> */}
        <FetchAPI />
        <SearchQuery />
        <TodoAPI />
    </div>
  );
}

export default App;
