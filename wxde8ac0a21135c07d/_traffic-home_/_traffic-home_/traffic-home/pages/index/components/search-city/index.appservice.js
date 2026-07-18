$gwx86_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_10 || [];
function gz$gwx86_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-city'])
Z([3,'swap-city-image'])
Z([[7],[3,'swapImage']])
Z([3,'swapCity'])
Z([a,[3,'swap-city '],[[2,'?:'],[[6],[[7],[3,'city']],[3,'isSwaping']],[1,'swap-city-rotate'],[1,'']]])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/02cc27e4d8c04effcfc968dea8d806e31773.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_10=true;
var x=['./traffic-home/pages/index/components/search-city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_10_1()
var lGE=_n('view')
_rz(z,lGE,'class',0,e,s,gg)
var aHE=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(lGE,aHE)
var tIE=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var eJE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(tIE,eJE)
_(lGE,tIE)
_(r,lGE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-city/index.wxml'] = [$gwx86_XC_10, './traffic-home/pages/index/components/search-city/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-city/index.wxml'] = $gwx86_XC_10( './traffic-home/pages/index/components/search-city/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/search-city/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/search-city/index.js";define("traffic-home/pages/index/components/search-city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{city:{type:Object,value:{}},swapImage:{type:String,value:""}},data:{fromCity:"",toCity:""},observers:{city:function(t){var i="",y="";t&&t.fromCity&&t.fromCity.cityName&&(i=t.fromCity.cityName.length>6?t.fromCity.cityName.substring(0,5)+"...":t.fromCity.cityName),t&&t.toCity&&t.toCity.cityName&&(y=t.toCity.cityName.length>6?t.toCity.cityName.substring(0,5)+"...":t.toCity.cityName),this.setData({fromCity:i,toCity:y})}},methods:{pickCityFrom:function(){this.triggerEvent("pickCityFrom")},pickCityTo:function(){this.triggerEvent("pickCityTo")},swapCity:function(){this.triggerEvent("swapCity")}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/search-city/index.js'});require("traffic-home/pages/index/components/search-city/index.js");