const toReal = (number) => {
    const formated = number.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    console.log(formated);

    return formated;
};

window.toReal = toReal;
