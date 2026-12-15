import json,sys
R='/home/santiago/projects/yt/linea-punteada/'
def P(lon,lat,z,*m):
    """primer plano vuela (zoom); los siguientes (zoom,palabra[,entrada]) o (lon,lat,zoom,palabra) vuelan"""
    out=[dict(centro=[lon,lat],zoom=z,entrada='zoom',deriva=.2)]
    for x in m:
        if len(x)==2: out.append(dict(centro=out[-1]['centro'],zoom=x[0],entrada='corte',deriva=.2,en=x[1]))
        elif len(x)==3: out.append(dict(centro=out[-1]['centro'],zoom=x[0],entrada=x[2],deriva=.2,en=x[1]))
        else: out.append(dict(centro=[x[0],x[1]],zoom=x[2],entrada='zoom',deriva=.2,en=x[3]))
    return out
def F(arch,pie,en,d=4,enc=None):
    r=dict(tipo='foto',buscar=arch.rsplit('.',1)[0][:60],archivo='File:'+arch,pie=pie,aparecerEn=en,duracionSeg=d)
    if enc: r['encuadre']=enc
    return r
def T(t,sub,en,d=3.4,**k): return dict(texto=t,sub=sub,tipo=k.pop('tipo','cifra'),aparecerEn=en,duracionSeg=d,**k)
def E(lon,lat,t,en,tipo='pin'): return dict(lon=lon,lat=lat,texto=t,tipo=tipo,aparecerEn=en)
def I(ic,en,ruta,d,esc=1.0): return dict(lon=ruta[0][0],lat=ruta[0][1],icono=ic,aparecerEn=en,duracionSeg=d,escala=esc,**({'ruta':ruta} if len(ruta)>1 else {}))
def C(t,d): return dict(texto=t,dice=d)
def B(texto,tramo,planos,**k): return dict(texto=texto,tramo=tramo,planos=planos,**k)

pts=[(-3.02,53.39,'BIRKENHEAD','1865-10-07'),(-12,46),(-24,15),(-33,-10),(-50,-36),(-64.5,-54.5),(-69,-56.6),(-76,-52),(-76,-45),(-73.9,-41.83,'ANCUD','1866-06-06'),
(-74.6,-36),(-73.2,-25),(-77.19,-12.07,'CALLAO'),(-76.7,-14.6),(-71.4,-17.66,'PACOCHA','1877-05-29'),(-70.18,-20.2,'IQUIQUE','1879-05-21'),(-70.25,-19.6,'PISAGUA','1879-06-02'),
(-70.38,-18.48,'ARICA'),(-70.9,-21.4),(-70.47,-23.64,'ANTOFAGASTA','1879-07-23'),(-71.2,-25.2),(-70.9,-27.05,'CALDERA','1879-08-06'),(-71.5,-22.6),(-70.45,-18.55),(-71.0,-21.2),(-70.5,-23.6),(-71.7,-26.2),(-71.4,-29.92,'COQUIMBO','1879-10-05'),
(-71.9,-26.6),(-70.55,-23.5),(-70.62,-22.95,'PUNTA ANGAMOS','1879-10-08'),(-72.2,-27.5),(-71.65,-32.99,'VALPARAÍSO'),(-72.4,-25.5),(-70.42,-18.5),(-70.2,-20.22),(-72.0,-26.8),(-71.66,-33.0),(-73.4,-35.2),(-73.08,-36.69,'TALCAHUANO')]
puntos=[]
for p in pts:
    d=dict(lon=p[0],lat=p[1])
    if len(p)>2: d['etiqueta']=p[2]
    if len(p)>3: d['fecha']=p[3]
    puntos.append(d)
IQ=(-70.22,-20.2);AR=(-70.4,-18.5);AN=(-70.5,-23.6);PA=(-70.65,-23.0);TA=(-73.08,-36.69);VA=(-71.7,-33.0)

apertura=B("Este barco era del Perú. Hoy flota en Chile, y hay peruanos que lo quieren de vuelta. ¿Quién tiene razón? En su cubierta murió Arturo Prat, héroe de Chile. En su torre murió Miguel Grau, héroe del Perú. Y su destino se decidió abajo, en la sala de máquinas, con el agua subiendo.",
 [0,0],[dict(centro=list(TA),zoom=12.4,entrada='corte',deriva=.2),dict(centro=list(TA),zoom=13.0,entrada='corte',deriva=.2,en='razón')],
 medios=[F('Huascar 293.jpg','MONITOR HUÁSCAR · TALCAHUANO, CHILE',0,4),F('Lugar de muerte de Arturo Prat.JPG','DONDE CAYÓ PRAT · CUBIERTA DEL HUÁSCAR','cubierta',3.2),
  F('Huascar en Talcahuano 01.jpg','DONDE CAYÓ GRAU · EL MISMO BARCO','torre',3.2),F('Sala de maquinas en el RH Huáscar.JPG','SALA DE MÁQUINAS DEL HUÁSCAR · HOY','sala',4)],
 contexto=C('¿QUIÉN TIENE RAZÓN?','razón'))

caps=[]
# ---------------------------------------------------------------- 1
caps.append(dict(titulo='LLEGÓ COMO AMIGO',bloques=[
 B("Lo construyen en Birkenhead, frente a Liverpool, en 1865. Lo encarga el Perú, que está en guerra con España.",[0,0],
  P(-3.02,53.39,6.2,(7.0,'Liverpool')),tarjetas=[T('1865','LO ENCARGA EL PERÚ','1865')]),
 B("Es un barco raro. Bajito, de hierro, con una torre que gira y dos cañones adentro. En la proa lleva un espolón: una punta para clavársela a otro barco.",[0,0],
  P(-3.02,53.39,7.4,(8.0,'cañones')),medios=[F('Huascar13.jpg','PLANO DEL HUÁSCAR · 1865','raro',4),F('Huascar 221.jpg','LA TORRE Y SUS DOS CAÑONES · HOY','cañones',4)],contexto=C('PROA = ARMA','espolón')),
 B("Baja por el Atlántico, da la vuelta por el sur, y en junio de 1866 entra en Ancud. Que queda en Chile. ¿Qué hace ahí un barco peruano?",[0,9],
  P(-35,5,2.6,(-70,-50,3.6,'sur'),(-73.9,-41.9,6.4,'Ancud'),(7.2,'peruano')),iconos=[I('barco','Atlántico',[[-12,46],[-24,15],[-33,-10],[-50,-36]],5),I('barco','vuelta',[[-69,-56.6],[-76,-52],[-76,-45],[-73.9,-41.83]],5)],
  etiquetas=[E(-72.6,-43.6,'CHILE','Chile','pais')]),
 B("Viene a ayudar. Perú y Chile son aliados, los dos contra España. El problema es que llega tarde: el gran combate del Callao fue hace un mes.",[9,9],
  P(-75,-27,3.4,(-77.15,-12.06,6.0,'Callao')),areas=[dict(tipo='pais',pais='Peru',color='rojo',trama='rayas',aparecerEn='Perú',etiqueta='PERÚ',etiquetaEn=[-75.5,-9.5]),dict(tipo='pais',pais='Chile',color='azul',trama='rayas',aparecerEn='Chile',etiqueta='CHILE',etiquetaEn=[-71.2,-30])],
  contexto=C('1866: ALIADOS','aliados'),iconos=[I('guerra','combate',[[-77.3,-12.06]],4)]),
 B("En 1877 unos rebeldes peruanos se lo llevan del Callao. Paran barcos británicos, les sacan carbón, y un almirante británico sale a buscarlo con dos buques. Le disparan durante horas. De noche, se les escapa.",[9,14],
  P(-77.2,-12.1,7.2,(-71.6,-17.7,7.4,'almirante'),(8.0,'horas')),tarjetas=[T('1877','SE LO LLEVAN UNOS REBELDES','rebeldes')],iconos=[I('barco','llevan',[[-77.19,-12.07],[-77.5,-12.9],[-76.9,-14.4]],6),I('barco','almirante',[[-71.45,-17.66],[-71.6,-17.75],[-71.75,-17.62]],9),I('🚢','dos',[[-72.15,-17.95],[-71.95,-17.85]],6),I('🚢','dos',[[-72.2,-17.8],[-72.0,-17.72]],6)],etiquetas=[E(-71.37,-17.62,'PACOCHA','almirante')],fuente=C('Debate en los Comunes, agosto de 1877','británico'))],
 siguiente=B("Dos años después, lo manda un marino que hasta hace poco era diputado: Miguel Grau. Y el enemigo ya no es España. Es Chile.",[14,14],
  P(-74,-18,4.4,(5.0,'enemigo')),medios=[F('Captain Miguel Grau Seminario.png','MIGUEL GRAU · FOTO DE COURRET','marino',4,'arriba')],contexto=C('EL ALIADO, AHORA ENEMIGO','enemigo'))))
# ---------------------------------------------------------------- 2
caps.append(dict(titulo='LA CARTA',bloques=[
 B("1879. Chile está en guerra con el Perú y Bolivia, y bloquea Iquique, que entonces era peruano. Pero sus barcos grandes andan lejos. Ahí quedan dos viejos de madera: la Esmeralda y la Covadonga.",[14,14],
  P(-70.6,-20.4,6.4,(*IQ,8.6,'Iquique'),(9.2,'Esmeralda')),areas=[dict(poligono=[[-70.38,-18.35],[-69.6,-17.6],[-69.5,-18.2],[-68.8,-20.0],[-68.8,-21.4],[-70.08,-21.4],[-70.2,-20.2],[-70.3,-18.9]],color='rojo',trama='rayas',etiqueta='PERÚ EN 1879',etiquetaEn=[-69.4,-19.6],aparecerEn='Perú')],
  tarjetas=[T('1879','GUERRA DEL PACÍFICO','1879',3.2)],iconos=[I('barco','Esmeralda',[[-70.25,-20.17]],6,.9),I('barco','Covadonga',[[-70.25,-20.28]],5,.9)]),
 B("El 21 de mayo, temprano, aparecen el Huáscar y la Independencia, los dos buques más fuertes del Perú. La Independencia persigue a la Covadonga, choca contra unas rocas y se pierde. Queda uno.",[14,15],
  P(-70.4,-20.25,8.2,(-70.25,-20.36,9.2,'persigue'),(9.8,'rocas')),iconos=[I('barco','Huáscar',[[-70.5,-20.0],[-70.32,-20.15]],5),I('🚢','persigue',[[-70.27,-20.28],[-70.24,-20.36],[-70.19,-20.45]],5),I('barco','Covadonga',[[-70.23,-20.33],[-70.2,-20.42],[-70.17,-20.5]],5,.8)],
  contexto=C('QUEDA EL HUÁSCAR','pierde')),
 B("Grau embiste a la Esmeralda con el espolón. Los cascos se tocan un momento. Y el comandante chileno, Arturo Prat, salta a la cubierta del Huáscar, casi solo. Muere ahí mismo. Tenía treinta y un años.",[15,15],
  P(*IQ,9.6,(10.2,'cascos')),medios=[F('Combate Naval Iquique-Thomas Somerscales.jpg','IQUIQUE · ÓLEO DE SOMERSCALES','embiste',4),F('Cuadro de Arturo Prat en el Huáscar.JPG','RETRATO DE PRAT · A BORDO DEL HUÁSCAR','Prat',4,'arriba')]),
 B("Al tercer golpe, la Esmeralda se hunde. Y Grau manda bajar los botes, para sacar del agua a los mismos que le estaban disparando. Unas cuentas dicen cincuenta y siete; la Marina peruana, sesenta y dos.",[15,15],
  P(*IQ,9.4,(10.0,'botes')),medios=[F('Combate Naval de Iquique - Nicolás Guzmán.jpg','SE HUNDE LA ESMERALDA · ÓLEO DE N. GUZMÁN','golpe',4)],tarjetas=[T('57 O 62','NÁUFRAGOS RESCATADOS','cincuenta',3.6)],fuente=C('Marina de Guerra del Perú, vía El Peruano','Marina')),
 B("Doce días más tarde, Grau se sienta a escribirle a la viuda de Prat. Le dice que su marido murió «en defensa y gloria de la bandera de su patria». Y le manda lo que él llevaba encima.",[15,16],
  P(-70.25,-19.65,8.8,(9.4,'marido')),medios=[F('Miguel Grau - Brev.jpg','LA CARTA DE GRAU · 2 DE JUNIO DE 1879','escribirle',4),F('Carmela carvajal-2.jpg','CARMELA CARVAJAL, VIUDA DE PRAT','manda',3.2,'arriba')],etiquetas=[E(-70.22,-19.6,'PISAGUA','Grau')]),
 B("Una espada sin vaina. El anillo de matrimonio. Unos guantes. Y tres fotos: una de ella, y dos de unos niños. Grau supone que son sus hijos.",[16,16],
  P(-70.25,-19.65,9.0,(9.6,'fotos')),tarjetas=[T('SU ESPADA','SIN VAINA','espada',3.0),T('3 FOTOS','SU MUJER Y DOS NIÑOS','fotos',4.0)],iconos=[I('💍','anillo',[[-70.45,-19.65]],4,1.4)]),
 B("Carmela Carvajal le contesta desde Valparaíso. Le habla de «la hidalguía del caballero antiguo».",[16,16],
  P(-71.5,-33.0,6.8,(7.4,'hidalguía')),etiquetas=[E(-71.62,-33.03,'VALPARAÍSO','Valparaíso')],fuente=C('Carta de Carmela Carvajal, 1-8-1879','contesta'))],
 siguiente=B("Mientras esas cartas van y vienen, la escuadra chilena busca a Grau. Y no lo encuentra.",[16,16],
  P(-72.5,-23.5,4.6,(5.1,'busca')),contexto=C('¿DÓNDE ESTÁ GRAU?','busca'))))
# ---------------------------------------------------------------- 3
caps.append(dict(titulo='UNO CONTRA LA ESCUADRA',bloques=[
 B("Chile tiene dos blindados, el Cochrane y el Blanco Encalada. Jorge Basadre, el historiador peruano, escribió que el Huáscar era «un buque inferior a cualquiera de los blindados enemigos».",[16,17],
  P(-71.5,-22,5.4,(5.9,'Basadre')),medios=[F('Blindado Almirante Cochrane.JPG','EL COCHRANE · FOTO DE 1903','Cochrane',4)],iconos=[I('🚢','Blanco',[[-72.2,-22.4],[-71.8,-21.6]],6,1.2),I('🚢','Blanco',[[-72.6,-23.2],[-72.2,-22.4]],6,1.2)],contexto=C('«INFERIOR» A LOS DOS','inferior')),
 B("Así que Grau no pelea con ellos. Pega y se va. Arica, Iquique, Antofagasta, Caldera. Corta el cable del telégrafo, se lleva un transporte. Y cuando llegan los blindados, ya es una mancha de humo.",[17,21],
  P(-71.4,-20.5,5.6,(-71.4,-24.5,5.4,'Antofagasta'),(5.9,'blindados')),iconos=[I('barco','Arica',[[-70.38,-18.48],[-70.9,-21.4],[-70.6,-23.5],[-71.2,-25.2],[-71.0,-27.0]],10,1.1),I('🚢','llegan',[[-73.4,-24.2],[-72.0,-25.6],[-71.4,-26.6]],6,1.1)],contexto=C('PEGAR Y DESAPARECER','Pega')),
 B("En julio le toca al Rímac, un vapor chileno cargado de caballería: doscientos cincuenta y ocho hombres y doscientos quince caballos. El Huáscar y la corbeta Unión lo capturan entero. No es fácil perder un escuadrón de caballería en el mar.",[21,21],
  P(-71.0,-23.5,6.8,(7.4,'caballos')),tarjetas=[T('215','CABALLOS CAPTURADOS EN EL MAR','caballos',4.0,icono='🐎')],iconos=[I('🚢','Rímac',[[-70.7,-24.3],[-70.65,-23.9],[-71.0,-23.2]],8),I('barco','Huáscar',[[-71.6,-23.9],[-71.15,-23.5],[-71.2,-23.0]],5),I('barco','Unión',[[-70.5,-23.4],[-70.75,-23.1]],5,.9)],etiquetas=[E(-70.4,-23.65,'ANTOFAGASTA','vapor')]),
 B("En Chile hay protestas, y el jefe de la escuadra, Juan Williams Rebolledo, termina renunciando.",[21,21],
  P(-70.7,-33.2,5.8,(6.4,'renunciando')),etiquetas=[E(-70.65,-33.45,'SANTIAGO','protestas')],contexto=C('RENUNCIA EL ALMIRANTE','renunciando')),
 B("En agosto, de noche, Grau prueba un arma nueva: un torpedo. Lo lanza contra un barco chileno. El torpedo sale, da una vuelta, y vuelve. Derechito hacia el Huáscar.",[21,25],
  P(-70.55,-23.6,8.6,(9.3,'torpedo'),(9.9,'vuelve')),iconos=[I('barco','prueba',[[-70.56,-23.6]],9,1.1),I('🚢','chileno',[[-70.44,-23.62]],7,1.1),I('💥','sale',[[-70.54,-23.6],[-70.48,-23.61],[-70.47,-23.575],[-70.51,-23.57],[-70.55,-23.59]],5,.7)],contexto=C('EL TORPEDO VUELVE','vuelve')),
 B("Un teniente, Fermín Díez Canseco, alcanza a desviarlo. Unos cuentan que en un bote; otros, que se tiró al agua. Guárdate ese apellido.",[25,25],
  P(-70.55,-23.6,9.6,(10.2,'apellido')),medios=[F('Cañón en el Monitor Huáscar.JPG','CAÑÓN A BORDO DEL HUÁSCAR · HOY','cuentan',3.6)],contexto=C('TENIENTE DÍEZ CANSECO','teniente')),
 B("Van casi cinco meses así. Un barco, y una escuadra entera detrás.",[25,27],
  P(-71.6,-24.5,4.8,(5.3,'escuadra')),tarjetas=[T('5 MESES','LA CAZA DEL HUÁSCAR, 1879','meses',3.8,tipo='linea-tiempo',desde='21 MAY',hasta='8 OCT')],iconos=[I('barco','barco',[[-70.6,-23.6],[-71.7,-26.2],[-71.5,-29.8]],7),I('🚢','escuadra',[[-72.6,-21.5],[-72.4,-24.0]],6),I('🚢','escuadra',[[-73.2,-21.2],[-73.0,-23.7]],6),I('🚢','detrás',[[-72.0,-20.8],[-71.8,-23.2]],6)])],
 siguiente=B("Entonces el nuevo jefe, Galvarino Riveros, cambia la pregunta. Ya no es dónde está Grau. Es por dónde tiene que pasar para volver a casa.",[27,27],
  P(-71.2,-24.2,5.6,(*PA,7.4,'pasar')),etiquetas=[E(-70.53,-23.03,'PUNTA ANGAMOS','pasar')],contexto=C('CERRARLE EL CAMINO','cambia'))))
# ---------------------------------------------------------------- 4
caps.append(dict(titulo='LAS VÁLVULAS',bloques=[
 B("8 de octubre, de madrugada. El Huáscar y la Unión navegan de vuelta al norte. A las tres y media ven humo. Viran, se alejan. A las siete y cuarto ven más humo. Esta vez, adelante.",[27,29],
  P(-70.75,-23.6,8.0,(8.5,'Viran'),(-70.75,-23.1,8.0,'siete')),iconos=[I('barco','Huáscar',[[-70.62,-23.75],[-70.95,-23.6],[-70.85,-23.3]],10),I('🚢','humo',[[-70.5,-23.35],[-70.75,-23.6]],7),I('🚢','siete',[[-71.1,-22.6],[-70.9,-22.85]],5),I('🚢','siete',[[-70.95,-22.5],[-70.8,-22.78]],5)],
  tarjetas=[T('3:30','HUMO DETRÁS','media',3.0),T('7:15','HUMO ADELANTE','cuarto',3.0)]),
 B("La Unión es rápida y se escapa. El Huáscar lleva el casco sucio: según su maquinista, da once nudos, y limpio daría doce.",[29,30],
  P(-70.75,-23.05,8.6,(9.1,'sucio')),tarjetas=[T('11 NUDOS','CON EL CASCO SUCIO','once',4.2,tipo='barras',barras=[dict(etiqueta='SUCIO',valor=11),dict(etiqueta='LIMPIO',valor=12)])],iconos=[I('barco','Unión',[[-70.8,-23.1],[-70.7,-22.6]],4,.9),I('barco','Huáscar',[[-70.8,-23.2],[-70.72,-23.02]],7)],etiquetas=[E(-70.53,-23.03,'PUNTA ANGAMOS','Unión')]),
 B("Pasadas las nueve empiezan los cañones. A los pocos minutos, un proyectil entra en la torre de mando, donde está Grau, y revienta adentro. El almirante muere en el acto. Los agujeros de ese día siguen marcados en el barco.",[30,30],
  P(*PA,9.4,(9.9,'proyectil')),medios=[F("Le Huascar attaque l'escadre chilienne.jpg",'EL COMBATE · GRABADO DE LA ÉPOCA','cañones',4),F('Huascar en Talcahuano 02.jpg','«PERFORACIÓN DE LA CORAZA» · 8-10-1879','agujeros',4)]),
 B("Toma el mando el segundo, y muere. El que sigue, herido. El que sigue, muerto. Así le toca a un teniente de veintiocho años, Pedro Garezón.",[30,30],
  P(*PA,9.0,(9.6,'herido')),tarjetas=[T('28 AÑOS','PEDRO GAREZÓN, TENIENTE PRIMERO','veintiocho',3.6)],medios=[F('Combate naval de Angamos - Somerscales (1890).jpg','ANGAMOS · ÓLEO DE SOMERSCALES, 1890','segundo',4)]),
 B("El timón está roto. Los cañones, inútiles. Hay fuego a bordo. Y quedan cuatro oficiales en pie, contándolo a él. Uno es Díez Canseco, el del torpedo. Entre los cuatro deciden hundir el barco.",[30,30],
  P(*PA,9.8,(10.4,'cuatro')),medios=[F('Huascar timonera.JPG','LAS RUEDAS DEL TIMÓN · HOY','timón',3.4)],tarjetas=[T('4','OFICIALES EN PIE','cuatro',3.4)],contexto=C('HUNDIR SU PROPIO BARCO','hundir')),
 B("Garezón lo escribió así: hundirlo «antes de que fuera presa del enemigo». Abajo, los maquinistas abren las válvulas. Empieza a entrar el mar. Pero para abrirlas tienen que parar la máquina. Y con el barco quieto, los botes chilenos lo alcanzan.",[30,30],
  P(*PA,10.2,(10.8,'válvulas'),(11.2,'quieto')),medios=[F('Huascar sala de Maquinas.jpg','LA MÁQUINA DEL HUÁSCAR · HOY','maquinistas',4)],iconos=[I('🚣','botes',[[-70.75,-23.03],[-70.67,-23.005]],4,1.1),I('🚣','botes',[[-70.74,-22.95],[-70.67,-22.985]],4,1.1),I('barco','quieto',[[-70.65,-23.0]],6,1.2)],fuente=C('Parte de Garezón, 10-10-1879','escribió')),
 B("Los marinos chilenos obligan a los maquinistas, «revólver en mano», a cerrar las válvulas. Ya había más de un metro de agua adentro.",[30,30],
  P(*PA,10.6,(11.0,'agua')),tarjetas=[T('4 PIES','DE AGUA EN LA SENTINA','metro',3.6)],contexto=C('«REVÓLVER EN MANO»','revólver')),
 B("O sea: los peruanos que lo defendían lo estaban hundiendo, y los chilenos que lo atacaban lo salvaron. Si esos botes se demoran un poco más, hoy no hay barco que pedir, ni barco que devolver.",[30,30],
  P(*PA,9.6,(*TA,8.0,'hoy')),medios=[F('Huascar1.jpg','EL HUÁSCAR EN TALCAHUANO','salvaron',4)],contexto=C('SUS ENEMIGOS LO SALVARON','salvaron')),
 B("Y ni siquiera coinciden en el final. El comandante del Cochrane, Juan José Latorre, informó que el Huáscar arrió la bandera y se rindió. Garezón, que la bandera estaba en el suelo porque se rompió la cadena que la sostenía.",[30,30],
  P(*PA,8.6,(9.2,'rindió')),medios=[F('Juan José Latorre - BCN.jpg','JUAN JOSÉ LATORRE, DEL COCHRANE','Latorre',4,'arriba')],tarjetas=[T('¿SE RINDIÓ?','DOS PARTES, DOS VERSIONES','Garezón',3.8)],fuente=C('Partes oficiales de Latorre y Garezón, 1879','informó'))],
 siguiente=B("Garezón pide quedarse a bordo. No por el barco: está buscando a Grau.",[30,30],P(*PA,9.8,(10.3,'buscando')),contexto=C('FALTA GRAU','buscando'))))
# ---------------------------------------------------------------- 5
caps.append(dict(titulo='LA OTRA BANDERA',bloques=[
 B("Encuentra muy poco. Un teniente chileno, Goñi, lo acompaña. Lo envuelven en la bandera de un bote. Y al sepultarlo, contó Garezón, fue Goñi quien marcó el lugar con una banderita peruana.",[30,30],
  P(-70.5,-23.05,9.0,(9.6,'sepultarlo')),iconos=[I('bandera','banderita',[[-70.45,-23.1]],5,1.3)],etiquetas=[E(-70.45,-23.1,'MEJILLONES','sepultarlo')],fuente=C('Memorando de Garezón, 1890','contó'),medios=[F('Dolores y Miguel Grau.jpg','GRAU Y SU ESPOSA, DOLORES CABERO','acompaña',3.4,'arriba')]),
 B("El barco no descansa. Menos de cinco meses después está frente a Arica, todavía peruana, reparado y con bandera chilena. Bloquea el puerto donde antes se refugiaba.",[30,34],
  P(-71.6,-28,4.6,(*AR,7.8,'Arica'),(8.4,'bandera')),medios=[F('Huáscar (ship, 1865).jpg','EL HUÁSCAR · FOTO DE HACIA 1880','reparado',4)],tarjetas=[T('27-2-1880','ARICA','Menos',3.2)]),
 B("Lo manda Manuel Thomson. Hasta seis días antes de Iquique, Thomson mandaba la Esmeralda. Lo cambiaron de buque, y le quedó a Prat.",[34,34],
  P(*AR,8.2,(8.7,'Prat')),tarjetas=[T('6 DÍAS','ANTES, LA ESMERALDA ERA SUYA','seis',3.6)],contexto=C('THOMSON, EN VEZ DE PRAT','quedó')),
 B("Sale a enfrentarlo un monitor peruano, el Manco Cápac. Thomson quiere hacer lo de Grau: clavarle el espolón. La máquina no responde a tiempo. Un proyectil lo mata en la cubierta.",[34,34],
  P(-70.42,-18.49,9.2,(9.8,'espolón')),medios=[F('21 monitor Manco Cápac (Archivo Histórico de Marina).jpg','EL MANCO CÁPAC · LITOGRAFÍA DE ÉPOCA','monitor',4)],iconos=[I('barco','quiere',[[-70.52,-18.52],[-70.44,-18.495]],5,1.1),I('🚢','quiere',[[-70.37,-18.48]],8,1.1),I('💥','proyectil',[[-70.44,-18.495]],3,1.1)]),
 B("En nueve meses, tres comandantes muertos en el mismo barco. Un chileno que lo asaltaba. Un peruano que lo mandaba. Y un chileno que lo mandaba también.",[34,34],
  P(-70.9,-21,5.6,(6.1,'también')),tarjetas=[T('3 EN 9 MESES','PRAT, GRAU, THOMSON','tres',4.5)],etiquetas=[E(-70.15,-20.21,'PRAT','asaltaba'),E(-70.53,-23.03,'GRAU','peruano'),E(-70.33,-18.48,'THOMSON','también')]),
 B("En 1888, ya en paz, el Huáscar vuelve a Iquique a buscar los restos de Prat. El barco donde murió lo lleva a Valparaíso.",[34,37],
  P(*IQ,7.6,(-71.6,-27,4.8,'barco'),(5.3,'Valparaíso')),tarjetas=[T('1888','EL HUÁSCAR LLEVA A PRAT','1888',3.4)],iconos=[I('barco','barco',[[-70.2,-20.22],[-72.0,-26.8],[-71.66,-33.0]],5,1.1)]),
 B("¿Y Grau? Estuvo años en el mausoleo de una familia chilena, en Santiago. La de Óscar Viel, marino de la otra escuadra y concuñado suyo: se habían casado con dos hermanas. Recién en 1890 volvió al Perú.",[37,37],
  P(-70.65,-33.45,7.6,(8.2,'escuadra'),(-74,-22,4.2,'1890')),etiquetas=[E(-70.65,-33.45,'SANTIAGO','mausoleo'),E(-77.04,-12.05,'LIMA','volvió')],contexto=C('FAMILIA EN LOS DOS BANDOS','hermanas'),iconos=[I('barco','volvió',[[-71.8,-32.5],[-74.5,-22],[-77.3,-12.3]],3)],fuente=C('Garezón, 1890; El Comercio (Lima)','marino'))],
 siguiente=B("Años después le revienta una caldera, y ya no sirve para la guerra. Lo normal era venderlo por kilo. Chile hizo otra cosa.",[37,37],
  P(-72.4,-35,5.8,(*TA,8.4,'Chile')),medios=[F('Monitor Huascar en 1903.JPG','EL HUÁSCAR · 1903','caldera',4)],contexto=C('¿CHATARRA?','kilo'))))
# ---------------------------------------------------------------- 6
caps.append(dict(titulo='¿QUIÉN TIENE RAZÓN?',bloques=[
 B("Con los años lo convirtió en santuario, y no solo de los suyos. En la cámara del comandante está el retrato de Grau. Y donde cayó hay una placa de la Armada de Chile. Dice: «caído en defensa de su patria». Casi las palabras que Grau usó para Prat.",[37,39],
  P(*TA,9.6,(10.2,'cayó')),medios=[F('Huascar Chapel 251.jpg','EL ORATORIO A BORDO · HOY','santuario',3.2),F('Huascar2.jpg','EL RETRATO DE GRAU EN LA CÁMARA · 2005','cámara',3.4),F('Huascar en Talcahuano 01.jpg','HOMENAJE DE LA ARMADA DE CHILE A GRAU','placa',4)]),
 B("Ahora sí, la pregunta. Con el derecho de guerra en la mano, es corta: si capturas un buque de guerra enemigo, es tuyo. El jurista James Brown Scott lo explicaba en 1917: ni siquiera hace falta un tribunal. Y el tratado de paz con el Perú no menciona al Huáscar.",[39,39],
  P(-73,-27,3.8,(4.3,'jurista'),(4.8,'tratado')),contexto=C('CAPTURA = PROPIEDAD','tuyo'),iconos=[I('tribunal','tribunal',[[-70.6,-28]],4,1.3),I('tratado','tratado',[[-75.5,-18]],4,1.3)],fuente=C('J. B. Scott, Am. J. of Int. Law, 1917','jurista')),
 B("Por eso, en el Perú suelen pedirlo como un gesto. En 2016, unos cincuenta congresistas propusieron que volviera de visita: noventa días, por el bicentenario.",[39,39],
  P(-77.04,-12.05,6.4,(7.0,'congresistas')),etiquetas=[E(-77.04,-12.05,'LIMA','Perú')],tarjetas=[T('90 DÍAS','DE VISITA EN EL PERÚ','noventa',3.6)],contexto=C('PERÚ: UN GESTO','gesto')),
 B("Y hay marinos peruanos que no lo quieren de vuelta. El vicealmirante retirado Jorge Montoya dijo que es «un trofeo de guerra», y que el tema terminó cuando Grau dejó de mandarlo.",[39,39],
  P(-77.04,-12.05,7.4,(7.9,'trofeo')),contexto=C('«UN TROFEO DE GUERRA»','trofeo'),fuente=C('Declaraciones a El Comercio, citadas por RPP','dijo'),iconos=[I('barco','terminó',[[-77.4,-12.2]],4,1.3)]),
 B("Chile contesta que el buque honra a los muertos de los dos países. Y que no se mueve.",[39,39],
  P(*TA,9.0,(9.6,'mueve')),medios=[F('Buque museo Huascar.jpg','EL HUÁSCAR, BUQUE MUSEO · TALCAHUANO','buque',4)],contexto=C('CHILE: NO SE MUEVE','mueve')),
 B("En 2010 apareció una tercera idea. El vicepresidente del Perú, Luis Giampietri, marino retirado, propuso, a título personal, hundirlo. Una tumba en el mar para los dos héroes. Así se terminaría, dijo, «lo que quiso hacer la dotación del Huáscar».",[39,39],
  P(-74.2,-34,5.0,(-73.6,-36.4,7.6,'mar')),tarjetas=[T('2010','LA TERCERA IDEA: HUNDIRLO','tercera',3.4)],iconos=[I('barco','hundirlo',[[-73.1,-36.62],[-73.35,-36.45],[-73.7,-36.4]],7,1.1)],contexto=C('CERRAR LO DE GAREZÓN','terminaría')),
 B("Entonces, ¿por qué lo tiene Chile? Porque lo capturó peleando, y porque alcanzó a cerrar las válvulas. De quién es, está claro: de la Armada de Chile. Lo que no está claro es qué se hace con un barco donde murieron los héroes de los dos.",[39,39],
  P(*TA,10.4,(10.9,'válvulas'),(9.0,'murieron','zoom')),medios=[F('Monitor Huáscar.jpg','EL HUÁSCAR, EMBANDERADO · 2013','claro',4)],contexto=C('CAPTURADO EN 1879','capturó'))]))

cierre=dict(texto="Ciento cuarenta y siete años después, sigue a flote. ¿Tú qué harías: dejarlo en Talcahuano, prestárselo al Perú, o terminar lo que empezó Garezón?",
 planos=[dict(centro=list(TA),zoom=9.4,entrada='zoom',deriva=.2,duracionSeg=4),dict(centro=[-74,-26],zoom=4.2,entrada='zoom',deriva=.1)],
 etiquetas=[dict(lon=-73.11,lat=-36.72,texto='EL HUÁSCAR, HOY'),dict(lon=-77.15,lat=-12.06,texto='EL CALLAO')],serie='LA GUERRA DEL PACÍFICO EN EL MAPA',pie='¿Dejarlo, prestarlo o hundirlo? Te leo abajo',segundosFinales=14)
fuentes=json.load(open(sys.path[0]+'/fuentes.json')); desc=open(sys.path[0]+'/desc.txt').read().strip()
props=dict(id='largo-huascar',vozRitmo='+6%',acento='amarillo',mapa=dict(proyeccion='globo',fondo='relieve',color='amarillo',escala=1.1,mostrarContador=False,mes=10,puntos=puntos),
 apertura=apertura,tarjetaTitulo=dict(texto='EL HUÁSCAR ERA DEL PERÚ. ¿POR QUÉ LO TIENE CHILE?',clave='HUÁSCAR'),capitulos=caps,cierre=cierre,fuentes=fuentes,descripcion=desc)
d=dict(plantilla='largo',id='largo-huascar',titulo='El Huáscar era del Perú. ¿Por qué lo tiene Chile?',descripcion=desc,hashtags=['#huascar','#historia','#peru','#chile','#guerradelpacifico','#miguelgrau'],miniatura='salida/caratulas/huascar.png',props=props)
json.dump(d,open(R+'contenido/borradores/largo-huascar.json','w'),ensure_ascii=False,indent=1)
t=[apertura['texto']]+[b['texto'] for c in caps for b in c['bloques']+([c['siguiente']] if 'siguiente' in c else [])]+[cierre['texto']]
print(sum(len(x.split()) for x in t),'palabras; cierre',len(cierre['texto']),'desc bytes',len(desc.encode()))
open(sys.path[0]+'/texto.txt','w').write('\n'.join(t))
