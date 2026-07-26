export default function PrivateRoute(){
  return <h1>You cannot view this in the browser</h1>
}


// any folder that we want to make private we can keep it as putting _(underscore)before the folder name and all the folders inside it will also become private even if you place page.tsx they won't be converted to a route


// we can use %5F if we want an underscore in our URL 