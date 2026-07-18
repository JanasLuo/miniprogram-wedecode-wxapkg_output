$gwx11_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_25 || [];
function gz$gwx11_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([1,true])
Z([a,[3,'popup-wrapper '],[[2,'?:'],[[7],[3,'isIpx']],[1,'popup-wrapper-ipx'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_25=true;
var x=['./sub-inner/setting/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_25_1()
var fOL=_v()
_(r,fOL)
if(_oz(z,0,e,s,gg)){fOL.wxVkey=1
var cPL=_mz(z,'view-catch',['catchtouchmove',1,'class',1],[],e,s,gg)
var hQL=_n('slot')
_(cPL,hQL)
_(fOL,cPL)
}
fOL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/setting/components/popup/index.wxml'] = [$gwx11_XC_25, './sub-inner/setting/components/popup/index.wxml'];else __wxAppCode__['sub-inner/setting/components/popup/index.wxml'] = $gwx11_XC_25( './sub-inner/setting/components/popup/index.wxml' );
	;__wxRoute = "sub-inner/setting/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/setting/components/popup/index.js";define("sub-inner/setting/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/ipx.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{popStyle:{type:String,value:""},show:{type:Boolean,value:!1,observer:function(e){this.setData({animation:e?"closeAnimationClass":"openAnimationClass"})}}},data:{isIpx:e()},methods:{modalChange:function(){this.triggerEvent("onClose")}}});
},{isPage:false,isComponent:true,currentFile:'sub-inner/setting/components/popup/index.js'});require("sub-inner/setting/components/popup/index.js");