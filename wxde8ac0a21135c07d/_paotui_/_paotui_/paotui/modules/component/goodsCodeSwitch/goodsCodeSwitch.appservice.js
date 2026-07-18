$gwx102_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_18 || [];
function gz$gwx102_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-code-switch'])
Z([3,'debounce'])
Z([3,'icon'])
Z([3,'goodsCodeInstruction-1000'])
Z([3,'https://p0.meituan.net/paotui/k2yfyex9p9o.png'])
Z([[7],[3,'canShowTip']])
Z(z[1])
Z([3,'closeTip-1000'])
Z([3,'https://p0.meituan.net/paotui/k447rc32p1r.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_18=true;
var x=['./paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_18_1()
var aZH=_n('view')
_rz(z,aZH,'class',0,e,s,gg)
var e2H=_mz(z,'image',['catch:tap',1,'class',1,'data-tap-method',2,'src',3],[],e,s,gg)
_(aZH,e2H)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,5,e,s,gg)){t1H.wxVkey=1
var b3H=_mz(z,'image',['catch:tap',6,'data-tap-method',1,'src',2],[],e,s,gg)
_(t1H,b3H)
}
t1H.wxXCkey=1
t1H.wxXCkey=3
_(r,aZH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'] = [$gwx102_XC_18, './paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'];else __wxAppCode__['paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'] = $gwx102_XC_18( './paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml' );
	;__wxRoute = "paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.js";define("paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,o=e(require("../../api/lx.js")),t=require("../../api/urls.js"),i=require("../../api/route.js"),s=e(require("../../customComponent.js")),a=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});(0,s.default)({properties:{goodsCodeSwitchChecked:{type:Boolean,value:!0},disableGoodsCodeSwitch:{type:Boolean,value:!1},canShowTip:{type:Boolean,value:!1},titleSize:{type:Number,value:28}},methods:{goodsCodeSwitchChange:function(){this.data.disableGoodsCodeSwitch||this.triggerEvent("goods-code-switch-change",{value:!this.data.goodsCodeSwitchChecked})},goodsCodeInstruction:function(){(0,i.navigateTo)({url:"/pages/webView/webView?url=".concat(encodeURIComponent(t.h5.goodsCodeInstruction))}),o.default.click("b_banma_bs1r4rml_mc")},handleGoodsCodeSwitcTap:function(){this.properties.disableGoodsCodeSwitch&&a.showToast({icon:"none",title:"非标准手机号无法使用收货码，收件人无需向骑手提供"})},closeTip:function(){this.triggerEvent("close-goods-code-tip")}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.js'});require("paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.js");