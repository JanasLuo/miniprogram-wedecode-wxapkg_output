$gwx102_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_70 || [];
function gz$gwx102_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'==='],[[7],[3,'certificationFlag']],[1,2]],[[2,'==='],[[7],[3,'certificationTestStrategy']],[1,'C']]])
Z([3,'debounce'])
Z([3,'goToCertificationInstruction-1000'])
Z([3,'strongCertificationTip'])
Z([3,'https://p1.meituan.net/paotui/kwg52cd65o.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_70=true;
var x=['./paotui/pages/index/components/certificationNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_70_1()
var xOX=_v()
_(r,xOX)
if(_oz(z,0,e,s,gg)){xOX.wxVkey=1
var oPX=_mz(z,'image',['catch:tap',1,'data-tap-method',1,'id',2,'src',3],[],e,s,gg)
_(xOX,oPX)
}
xOX.wxXCkey=1
xOX.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/index/components/certificationNew/index.wxml'] = [$gwx102_XC_70, './paotui/pages/index/components/certificationNew/index.wxml'];else __wxAppCode__['paotui/pages/index/components/certificationNew/index.wxml'] = $gwx102_XC_70( './paotui/pages/index/components/certificationNew/index.wxml' );
	;__wxRoute = "paotui/pages/index/components/certificationNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/index/components/certificationNew/index.js";define("paotui/pages/index/components/certificationNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../../../modules/api/lx.js")),i=require("../../store/index.js");(0,t(require("../../../../modules/customComponent.js")).default)({attached:function(){(0,i.useStore)(this,["certificationFlag","certificationTestStrategy","pageMode"])},methods:{goToCertificationInstruction:function(t){var r=(0,i.getState)((function(t){return t.certificationTestStrategy}));(0,i.dispatch)((function(t){return t.navigateTo}),{pageName:"/preference/pages/certificationInstruction/certificationInstruction?certificationTestStrategy="+r}),"weakCertificationTip"===t.target.id&&e.default.click("b_banma_f7cert72_mc",{businessType:1}),"strongCertificationTip"===t.target.id&&e.default.click("b_banma_t52qkdjr_mc",{businessType:1})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/pages/index/components/certificationNew/index.js'});require("paotui/pages/index/components/certificationNew/index.js");