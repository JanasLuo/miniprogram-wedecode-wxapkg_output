$gwx63_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_0 || [];
function gz$gwx63_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'picker-inner '],[[7],[3,'typeIpx']]])
Z([3,'picker-header'])
Z([3,'header'])
Z([3,'hideOption'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/00f55ef17e4f7062714551d62a3c6718661.png'])
Z([3,'body'])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_0=true;
var x=['./sub_medicine_pages/medicine/components/picker-custom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_0_1()
var eFB=_v()
_(r,eFB)
if(_oz(z,0,e,s,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',1,e,s,gg)
var oHB=_n('view')
_rz(z,oHB,'class',2,e,s,gg)
var xIB=_n('slot')
_rz(z,xIB,'name',3,e,s,gg)
_(oHB,xIB)
var oJB=_mz(z,'image',['bind:tap',4,'class',1,'src',2],[],e,s,gg)
_(oHB,oJB)
_(bGB,oHB)
var fKB=_n('slot')
_rz(z,fKB,'name',7,e,s,gg)
_(bGB,fKB)
var cLB=_n('slot')
_rz(z,cLB,'name',8,e,s,gg)
_(bGB,cLB)
_(eFB,bGB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/components/picker-custom/index.wxml'] = [$gwx63_XC_0, './sub_medicine_pages/medicine/components/picker-custom/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/components/picker-custom/index.wxml'] = $gwx63_XC_0( './sub_medicine_pages/medicine/components/picker-custom/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/components/picker-custom/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/components/picker-custom/index.js";define("sub_medicine_pages/medicine/components/picker-custom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/ipx.js"));Component({options:{multipleSlots:!0},data:{showWrap:"none",typeIpx:(0,e.default)()?"type-ipx":""},properties:{show:{type:Boolean,value:!1,observer:function(e){var t=this;!0===this.properties.animate&&!1===e?(this.setData({showWrap:"hide"}),setTimeout((function(){t.setData({showWrap:"none"})}),300)):this.setData({showWrap:e?"show":"none"})}},animate:{type:Boolean,value:!0},blackClick:{type:Boolean,value:!1},opacity:{type:Number,value:.3}},methods:{hideOption:function(){this.triggerEvent("close")},confirm:function(){this.properties.blackClick&&this.triggerEvent("close",{click:"black"})}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/components/picker-custom/index.js'});require("sub_medicine_pages/medicine/components/picker-custom/index.js");