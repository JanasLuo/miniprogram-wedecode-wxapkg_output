$gwx64_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_10 || [];
function gz$gwx64_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAgreement']])
Z([3,'_p'])
Z([3,'fb14c'])
Z([[8],'tap',[[8],'en',[1,'onChange']]])
Z([3,'_tic'])
Z([3,'c7916a'])
Z([3,'18px'])
Z([[7],[3,'checked']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_10=true;
var x=['./packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_10_1()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var h7C=_mz(z,'a',['bind:_init',4,'customClass',1,'iconSize',2,'value',3],[],e,s,gg)
_(c6C,h7C)
_(f5C,c6C)
}
f5C.wxXCkey=1
f5C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'] = [$gwx64_XC_10, './packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml'] = $gwx64_XC_10( './packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.wxml' );
	;__wxRoute = "packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js";define("packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Xn35",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Xn35:function(e,t,r){r.r(t);var o=r("VbWc"),s=r("2bgu"),c={props:{},data:()=>({showAgreement:!1,checked:!1,protocol:{}}),created(){Object(o.a)(["SHOP_MEMBER_AGREEMENT"]).then(e=>{var{protocolData:t=[]}=e||{};if(Array.isArray(t)&&t.length){var[r]=t;this.protocol=r,this.showAgreement=!0}})},methods:{onChange(){this.checked=!this.checked},openProtocol(){Object(s.b)({url:"/pages/common/webview-page/index?src="+encodeURIComponent(this.protocol.url),type:"navigateTo",web:{type:"safeLink",safeLink:{url:this.protocol.url}}})},getAgreeStatus(){return{showAgreement:this.showAgreement,checked:this.checked,id:this.protocol.agreementTplId}}},ud:!0},n=r("9ZMt");t.default=n.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js'});require("packages/goods-minor/@y/tuc/src/fast-join/components/agreement/index.js");