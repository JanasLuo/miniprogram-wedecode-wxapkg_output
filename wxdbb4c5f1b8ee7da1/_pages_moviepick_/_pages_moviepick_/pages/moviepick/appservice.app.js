/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
function gz$gwx6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_1
__WXML_GLOBAL__.ops_cached.$gwx6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'error'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_1
}
function gz$gwx6_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_2)return __WXML_GLOBAL__.ops_cached.$gwx6_2
__WXML_GLOBAL__.ops_cached.$gwx6_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_2);return __WXML_GLOBAL__.ops_cached.$gwx6_2
}
function gz$gwx6_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_3)return __WXML_GLOBAL__.ops_cached.$gwx6_3
__WXML_GLOBAL__.ops_cached.$gwx6_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'objective-state'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_3);return __WXML_GLOBAL__.ops_cached.$gwx6_3
}
function gz$gwx6_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_4)return __WXML_GLOBAL__.ops_cached.$gwx6_4
__WXML_GLOBAL__.ops_cached.$gwx6_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-progress'])
Z([3,'movie-list'])
Z([3,'movie-list-container'])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[[6],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[3,'bonusDrawed']]]])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'bonusInfo']],[3,'step']],[1,1]],[[6],[[7],[3,'bonusInfo']],[3,'pickMovieId']]])
Z([3,'movie-picked-container'])
Z([[2,'&&'],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[[6],[[6],[[7],[3,'bonusInfo']],[3,'mainAssistInfo']],[3,'bonusDrawed']]])
Z([[6],[[7],[3,'bonusInfo']],[3,'pickedMovieInfo']])
Z([[2,'==='],[[7],[3,'activityStatus']],[1,2]])
Z([[8],'movieList',[[7],[3,'movieList']]])
Z([3,'movie-swipper'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx6_4);return __WXML_GLOBAL__.ops_cached.$gwx6_4
}
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/moviepick/components/_error.wxml','./pages/moviepick/components/_header.wxml','./pages/moviepick/components/_objective.wxml','./pages/moviepick/components/_subjective.wxml'];d_[x[0]]={}
d_[x[0]]["error"]=function(e,s,r,gg){
var z=gz$gwx6_1()
var b=x[0]+':error'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_error.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["header"]=function(e,s,r,gg){
var z=gz$gwx6_2()
var b=x[1]+':header'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_header.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx6_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["objective-state"]=function(e,s,r,gg){
var z=gz$gwx6_3()
var b=x[2]+':objective-state'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_objective.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx6_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["main-progress"]=function(e,s,r,gg){
var z=gz$gwx6_4()
var b=x[3]+':main-progress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_subjective.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["movie-list"]=function(e,s,r,gg){
var z=gz$gwx6_4()
var b=x[3]+':movie-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_subjective.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',2,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(fE,cI)
var oJ=_oz(z,10,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],1,4802)
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["movie-swipper"]=function(e,s,r,gg){
var z=gz$gwx6_4()
var b=x[3]+':movie-swipper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/moviepick/components/_subjective.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx6_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_error.wxml'] = [$gwx6, './pages/moviepick/components/_error.wxml'];else __wxAppCode__['pages/moviepick/components/_error.wxml'] = $gwx6( './pages/moviepick/components/_error.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_header.wxml'] = [$gwx6, './pages/moviepick/components/_header.wxml'];else __wxAppCode__['pages/moviepick/components/_header.wxml'] = $gwx6( './pages/moviepick/components/_header.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_objective.wxml'] = [$gwx6, './pages/moviepick/components/_objective.wxml'];else __wxAppCode__['pages/moviepick/components/_objective.wxml'] = $gwx6( './pages/moviepick/components/_objective.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviepick/components/_subjective.wxml'] = [$gwx6, './pages/moviepick/components/_subjective.wxml'];else __wxAppCode__['pages/moviepick/components/_subjective.wxml'] = $gwx6( './pages/moviepick/components/_subjective.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviepick/components/_pick-comp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/tpl"),i=require("../../../scripts/utils");module.exports=t.extends({key:"PickComp",data:{},constructor:function(){t.apply(this,arguments)},bindEvent:function(){this.page.pick=i.throttle(this.pick.bind(this),2e3)},pick:function(t){var i=t.currentTarget.dataset,e=i.movieId,s=i.index;this.emit("pickMovie",e,s)},flaunt:function(){this.emit("flaunt"),this.emit("requestSubscribeTrigger")},getResult:function(){this.emit("getResult"),this.emit("requestSubscribeTrigger")},requestSubscribe:function(){this.emit("requestSubscribeTrigger")}})}();
},{isPage:false,isComponent:false,currentFile:'pages/moviepick/components/_pick-comp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviepick/components/_share-photo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={getDrawData:function(e,r,t,i,d){return{width:750,height:1299,imgArr:[{drawType:"image",url:"https://obj.pipi.cn/festatic/common/image/0a37e36ea26187d8c498fe7fc79fe676.png",x:0,y:0,width:750,height:1299,zIndex:1,id:1},{drawType:"image",url:d,x:251,y:695,width:246,height:322,zIndex:2,id:2,borderColor:"#F7D698",borderWidth:2,borderRadius:12}],rectArr:[],avatarArr:[{drawType:"avatar",x:376,y:487,zIndex:3,radius:54,url:t||"https://obj.pipi.cn/festatic/common/image/340a1b93e08ad891ec1dbba43a05bdfe.png",id:3,borderColor:"#FFAB10",borderWidth:2},{drawType:"avatar",x:602,y:1149,zIndex:6,radius:74,url:e,id:6}],circleArr:[],textArr:[{drawType:"text",x:375,y:570,zIndex:5,color:"#EA261E",text:r||"",fontSize:22,textAlign:"center",id:5},{drawType:"text",x:375,y:1058,zIndex:6,color:"#996C5A",text:i,fontSize:27,textAlign:"center",id:6,fontWeight:"bold"}],lineArr:[],shapeArr:[]}}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviepick/components/_share-photo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/moviepick/components/_time-change.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e.toString().length<2?"0"+e:e}module.exports={getDateOrTime:function(t){var n=new Date(t.replace(/-/g,"/")),g=n.getTime(),r=(new Date).getTime()-g;if(!(r<0))return r/864e5>=1?n.getMonth()+1+"月"+n.getDate()+"日":e(n.getHours())+":"+e(n.getMinutes())},getDate:function(e){return(e=new Date(e.replace(/-/g,"/"))).getMonth()+1+"月"+e.getDate()+"日"}}}();
},{isPage:false,isComponent:false,currentFile:'pages/moviepick/components/_time-change.js'});