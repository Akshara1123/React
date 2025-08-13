function customRender(reactElement, container){
    // const domElement = document.createElement(reactElement.type)
    // domElement.innerHTML = reactElement.children
    // domElement.setAttribute('href', reactElement.props.href)
    // domElement.setAttribute('target', reactElement.props.target)

    // container.appendChild(domElement)

    
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    for ( const prop in reactElement.props){                      
        if(prop==='children') continue;                             //can ignore 
        domElement.setAttribute(prop, reactElement.props[prop])          //setting properties ek baar me...not repeating lke above
    }
    container.appendChild(domElement)

}
const reactElement = {
    type:'a',                                        //properties
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'click me'
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)            //inject reactElement into mainContainer
