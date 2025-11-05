import { useState } from 'react'
import Container from './components/Container'
import Text from './components/Text'
import Input from './components/Input'
import Button from './components/Button'
import Span from './components/Span'
import Show from './assets/Show-card.svg'
import Image from './components/Image'
import { ThreeDots } from 'react-loader-spinner'

function App() {
  const [count , setCount] = useState("")
  const [number , setNumber] = useState("")
  const [year , setYear] = useState("")
  const [month , setMonth] = useState("")
  const [cvc , setCvc] = useState("")
  const [show , setShow] = useState(false)
  const [spinner , setSpinner] = useState(false)
  const [card , setCard] = useState(false)


  const maxLength = 16;
  const padded = (number + "0".repeat(maxLength)).slice(0, maxLength);

  const groups = padded.match(/.{1,4}/g); 

  return (
    <div className='main-container'>      
       <Container className="styled-box" width={400} height="100vh" >
        <Container className="card-front" width={447} height={245} >
          <Container className="card-ovals" width={383} height={47}>
            <Container className="large-oval" />
            <Container className="small-oval" />
          </Container>
          <Container className="card-info" width={383} height={80}>
            <Container className="top-info" >
              {groups.map((item , i) => (
                <div key={i}>{item.split('').map((char , j) => (
                  <span key={j}>{char}</span>
                ))}</div>
              ))}
            </Container>
            <Container className="bottom-info">
              <Text>{`${count || "Jane appleseed"}`}</Text>
              <Text>{`${month || "00"}/${year || "00"}`}</Text>
            </Container>
          </Container>
        </Container>
        <Container className="card-back" width={447} height={245} >
          <Container className="top-bg" />
          <Container className="middle-bg" >
            {`${cvc || "000"}`}
          </Container>
          <Container className="bottom-bg" />
        </Container>
      </Container>
      <Container className="right-box" width="100%" height="100vh" >
        <form onSubmit={(e) => {
          e.preventDefault()
          if (
            count.trim().length < 6 ||
            number.trim().length !== 16 ||
            month.trim().length !== 2 ||
            year.trim().length !== 2 ||
            cvc.trim().length !== 3
          ) {
            return;
          }
          setShow(true)
          setSpinner(true);
          setTimeout(() => {
            setCount("");
            setNumber("");
            setMonth("");
            setYear("");
            setCvc("");
            setSpinner(false);
            setCard(true);
          }, 2000);
        }}>
        <Container display={!card && "none" } className="show-cardHolder-box" width={381} height={291}  >
          <Container >
            {<Image url={Show} alt="confrim_img"/>}
            </Container>
          <Container  >
            <Text >THANK YOU!</Text>
            <Text >We've added your card details</Text>
          </Container>
          <Container >
            <Button onClick={() => 
              {
                setShow(false)
                setCard(false)}}
                 width={381} height={53} >
              Continue
            </Button>
          </Container>
        </Container>

        <Container  display={show  && "none"}  className="cardHolder-box" width={400} height={400} bgColor="white" >
          <Container className="first-inp" width="100%" height={69}  > 
            <Text heigth={15}>Cardholder Name</Text>
            <Input minLength={6} value={count} maxLength={20}   onChange={(e) => {
              const valu = e.target.value.replace(/[^a-zA-Z ]/g, '')
              setCount(valu)
            }} 
            placeholder="e.g. Jane Appleseed" height={45} />
          </Container>
          <Container className="second-inp"width="100%" height={69}  >
            <Text heigth={15}>Card Number</Text>
            <Input required="required" minLength={16} maxLength={16} value={number} onChange={(e) => {
              const val =  e.target.value.replace(/\D/g, '');
              setNumber(val)
            }
            } placeholder="e.g. 1234 5678 9123 0000" height={45} />
          </Container>
          <Container className="third-inp" width="100%" height={69}  >
            <Text classname='text' heigth={15}>
              <Span >Exp. Date (MM/YY)</Span>
              <Span>CVC</Span>
            </Text>
            <Container className="input-cards" >
              <Input 
              required="required"
               maxLength={2}
               minLength={2}
               value={month}
               onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                const raw = val.slice(0,2);
                if(raw === '' || parseInt(raw) >=0 && parseInt(raw) <=12){
                  setMonth(raw)
                }
               }}
               placeholder="MM" width={80} height={45} />
              <Input
              required="required"
              minLength={2}
              value={year}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '');
                const raw = val.slice(0,2);
               setYear(raw)
              }}
              maxLength={2}
              placeholder="YY" width={80} height={45} />
              <Input
              required="required"
              value={cvc}
              minLength={3}
              maxLength={3}
              onChange={(e) => {
               const val =  e.target.value.replace(/\D/g, '');
                setCvc(val)
              }}
              placeholder="e.g. 123" width={191} height={45} />
            </Container>
          </Container>
          <Container className='fourth-inp'width="100%" height={53}  >
            <Button type="submit"  width="100%" height="100%" >
              Confrim
            </Button>
          </Container>
        </Container>
        {spinner && (
        <ThreeDots
          visible={true}
          height="80"
          width="80"
          color="#21092F"
          radius="9"
          ariaLabel="three-dots-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
        )}
        </form>
      </Container>
    
    </div>
  )
}

export default App