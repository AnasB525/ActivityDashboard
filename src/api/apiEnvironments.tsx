const IsProd = true;

const ProdEnvironment = {
    baseUrl:"https://swfapi-prod.azurewebsites.net/api",
    ImageUrl:"https://swfapi-prod.azurewebsites.net/uploads",
}

const StagEnvironment = {
    baseUrl:"https://swfapi-stage.azurewebsites.net/api",
    ImageUrl:"https://swfapi-stage.azurewebsites.net/uploads",
}

export const Environment = IsProd ? ProdEnvironment:StagEnvironment;
