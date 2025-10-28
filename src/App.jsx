import FAQ from "./components/FAQ";
import { FaqProvider } from "./context/FaqContext";

export default function App(){
  return(
    <>
      <FaqProvider>
        <FAQ/>
      </FaqProvider>
    </>
  )
}