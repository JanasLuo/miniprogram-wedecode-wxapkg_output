$gwx63_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_9 || [];
function gz$gwx63_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'product']]])
Z([3,'xmodal_bd'])
Z([[6],[[7],[3,'product']],[3,'memberPriceNotice']])
Z([3,'select'])
Z([3,'xmodal_bd_item'])
Z([[2,'!='],[[6],[[7],[3,'product']],[3,'memberPriceType']],[[7],[3,'promoTag']]])
Z([3,''])
Z([[6],[[7],[3,'product']],[3,'jdPriceIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_9=true;
var x=['./pages/cart_subpackage/switch-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_9_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',1,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,2,e,s,gg)){o2D.wxVkey=1
}
var l3D=_mz(z,'view',['catch:tap',3,'class',1,'data-checked',2,'data-name',3],[],e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,7,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
_(c1D,l3D)
o2D.wxXCkey=1
_(oZD,c1D)
}
oZD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_subpackage/switch-price/index.wxml'] = [$gwx63_XC_9, './pages/cart_subpackage/switch-price/index.wxml'];else __wxAppCode__['pages/cart_subpackage/switch-price/index.wxml'] = $gwx63_XC_9( './pages/cart_subpackage/switch-price/index.wxml' );
	;__wxRoute = "pages/cart_subpackage/switch-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_subpackage/switch-price/index.js";define("pages/cart_subpackage/switch-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/component.js"),t=require("../../cart/pack_jd/common/zw-report"),r=require("../../cart/pack_jd/common/zw-constant");new e.JDComponent({properties:{show:{type:Boolean,value:!1},product:{type:Object,value:null,observer:"refresh"}},data:{promoTag:""},methods:{refresh:function(e){this.setData({promoTag:e?e.promoTag:""})},select:function(e){var a=e.currentTarget.dataset,o=a.checked,c=a.name;o||(this.setData({promoTag:c}),t.REPORT.click({eid:r.CART_CHANGEPRICE_CLK,eparam:{mainskuid:this.data.product.mainSku.id||"",price_type:c}}),this.triggerEvent("select",{name:c,product:this.data.product}))},close:function(e){this.triggerEvent("close",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_subpackage/switch-price/index.js'});require("pages/cart_subpackage/switch-price/index.js");