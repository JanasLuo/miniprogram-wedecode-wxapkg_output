$gwx72_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_10 || [];
function gz$gwx72_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'nowIndex']]])
Z([3,'closeTip'])
Z([a,[3,'tip-box '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'position']],[3,'textAlign']],[1,'right']],[1,'icon-right'],[1,'']]])
Z([a,[3,'top: '],[[6],[[7],[3,'position']],[3,'top']],[3,'; left: '],[[6],[[7],[3,'position']],[3,'left']]])
Z([3,'tip-arrow-icon'])
Z([3,'https://p1.meituan.net/travelcube/965f776a7d19f12b6ff4b32d072898b8736.png@27w_12h_80q'])
Z([3,'tip-close-icon'])
Z([3,'https://p0.meituan.net/travelcube/debc19fc54ce6d84a1839235ade4bfe3685.png@24w_24h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_10=true;
var x=['./bus-miniprogram/components/tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_10_1()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
var aVE=_mz(z,'view',['catchtap',1,'class',1,'style',2],[],e,s,gg)
var tWE=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aVE,tWE)
var eXE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(aVE,eXE)
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/tip/index.wxml'] = [$gwx72_XC_10, './bus-miniprogram/components/tip/index.wxml'];else __wxAppCode__['bus-miniprogram/components/tip/index.wxml'] = $gwx72_XC_10( './bus-miniprogram/components/tip/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/tip/index.js";define("bus-miniprogram/components/tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},text:{type:String,value:""},position:{type:Object,value:{top:"0rpx",left:"0rpx",textAlign:"left"}},index:{type:Number,value:-1},nowIndex:{type:Number,value:-1}},data:{selector:"#tip"},methods:{closeTip:function(){this.triggerEvent("closeTip")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/tip/index.js'});require("bus-miniprogram/components/tip/index.js");