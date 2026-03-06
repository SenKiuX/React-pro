- Repositorio = carpeta  controlada por Git
- commit = snapshot del proyecto 
- Rama (branch) = linea de trabajo 
    - local 
    - internet
    - Repo 


#  git init 
- arrancar un git en el folder 

# git clone 
- npm i 

# estado de los archivos 
- git status 

# git add 
- git add . --> agrega todo
- git add archivo txt 

# git commit 
- Alias  -> git commit -m "mensaje"

# git push 
- git push origin main -u feature_ejemplo 
- git push origin feature_ejemplo 

- Branch main --> Estable 
- Branch develop --> desarrollo
    - hijos --> features 
        - develop/view-login 

# git branch 
- crea una rama 

# git checkout nombreRama 
- moverse en una rama

# git branch -d nombre-rama 

# git fetch 
- bajar las ramas del repo 

# Mezclar ramas (merge)
- git merge nombre-rama 
    - git add .  + git commit 
    - develop -> git pull - baja lo que tiene el repo 
     - van a su rama y hacen git merge develop 

- Resolver de conflictos - entrantes - salientes - locales - rechazar

<<<<<<<<<<HEAD
tu version 


===========

version de la otra rama 

>>>>>>>>>> rama -objetivo

# 