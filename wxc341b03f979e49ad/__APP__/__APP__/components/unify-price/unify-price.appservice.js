$gwx_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_72 || [];
function gz$gwx_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'PriceText'])
Z([3,'PriceView'])
Z([3,'subView'])
Z([[7],[3,'views']])
Z([[2,'==='],[[6],[[7],[3,'subView']],[3,'tag']],[1,'text']])
Z([[10],[[7],[3,'subView']]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'subView']],[3,'tag']],[1,'image']])
Z([[2,'==='],[[6],[[7],[3,'subView']],[3,'tag']],[1,'space']])
Z([3,'line'])
Z([[6],[[7],[3,'priceData']],[3,'lines']])
Z([[2,'==='],[[6],[[7],[3,'line']],[3,'tag']],[1,'view']])
Z([[10],[[7],[3,'line']]])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_72=true;
var x=['./components/unify-price/unify-price.wxml'];d_[x[0]]={}
d_[x[0]]["PriceText"]=function(e,s,r,gg){
var z=gz$gwx_XC_72_1()
var b=x[0]+':PriceText'
r.wxVkey=b
gg.f=$gdc(f_["./components/unify-price/unify-price.wxml"],"",1)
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
d_[x[0]]["PriceView"]=function(e,s,r,gg){
var z=gz$gwx_XC_72_1()
var b=x[0]+':PriceView'
r.wxVkey=b
gg.f=$gdc(f_["./components/unify-price/unify-price.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,4,fE,oD,gg)){oH.wxVkey=1
var lK=_v()
_(oH,lK)
var aL=_oz(z,6,fE,oD,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,5,fE,oD,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],1,566)
}
var cI=_v()
_(cF,cI)
if(_oz(z,7,fE,oD,gg)){cI.wxVkey=1
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,8,fE,oD,gg)){oJ.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,3,xC,e,s,gg,oB,'subView','index','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_72_1()
var hCZ=_v()
_(r,hCZ)
var oDZ=function(oFZ,cEZ,lGZ,gg){
var tIZ=_v()
_(lGZ,tIZ)
if(_oz(z,11,oFZ,cEZ,gg)){tIZ.wxVkey=1
var eJZ=_v()
_(tIZ,eJZ)
var bKZ=_oz(z,13,oFZ,cEZ,gg)
var oLZ=_gd(x[0],bKZ,e_,d_)
if(oLZ){
var xMZ=_1z(z,12,oFZ,cEZ,gg) || {}
var cur_globalf=gg.f
eJZ.wxXCkey=3
oLZ(xMZ,xMZ,eJZ,gg)
gg.f=cur_globalf
}
else _w(bKZ,x[0],1,1111)
}
tIZ.wxXCkey=1
return lGZ
}
hCZ.wxXCkey=2
_2z(z,10,oDZ,e,s,gg,hCZ,'line','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/unify-price/unify-price.wxml'] = [$gwx_XC_72, './components/unify-price/unify-price.wxml'];else __wxAppCode__['components/unify-price/unify-price.wxml'] = $gwx_XC_72( './components/unify-price/unify-price.wxml' );
	;__wxRoute = "components/unify-price/unify-price";__wxRouteBegin = true;__wxAppCurrentFile__="components/unify-price/unify-price.js";define("components/unify-price/unify-price.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../npm/@sgfe/flashbuy_price_mini/build/index.cjs.js"),r=e(require("./monitor.js")),t=e(require("./unify-price-identify.js"));require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{unifyPrice:{type:Object,observer:function(e){this.updateUnifyPrice(e)}},saleFontSize:Number,wordSize:Number,priceScene:Number,identify:String,monitorExtra:Object},data:{priceData:Object},methods:{updateUnifyPrice:function(e){var n=this.properties,a=n.saleFontSize,c=n.priceScene,s=n.identify,o=n.monitorExtra;t.default;var u=(0,i.renderPrice)({unifyPrice:e,priceScene:c,saleFontSize:a,hostType:i.HostType.MINI_PROGRAM,identify:s,monitorExtra:o},r.default);this.setData({priceData:u})}}});
},{isPage:false,isComponent:true,currentFile:'components/unify-price/unify-price.js'});require("components/unify-price/unify-price.js");