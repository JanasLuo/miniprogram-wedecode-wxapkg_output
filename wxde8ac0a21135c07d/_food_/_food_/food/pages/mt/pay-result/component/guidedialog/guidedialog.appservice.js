$gwx53_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_74 || [];
function gz$gwx53_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideDialog'])
Z(z[0])
Z([[2,'!'],[[7],[3,'show']]])
Z([3,'guide-triangle'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/travelcube/a2cfa2cd4bf91e0bf6df78e68f0d76f8388.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_74=true;
var x=['./food/pages/mt/pay-result/component/guidedialog/guidedialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_74_1()
var oR1=_mz(z,'view',['bindtap',0,'catchtap',1,'hidden',1],[],e,s,gg)
var xS1=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(oR1,xS1)
_(r,oR1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/pay-result/component/guidedialog/guidedialog.wxml'] = [$gwx53_XC_74, './food/pages/mt/pay-result/component/guidedialog/guidedialog.wxml'];else __wxAppCode__['food/pages/mt/pay-result/component/guidedialog/guidedialog.wxml'] = $gwx53_XC_74( './food/pages/mt/pay-result/component/guidedialog/guidedialog.wxml' );
	;__wxRoute = "food/pages/mt/pay-result/component/guidedialog/guidedialog";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/pay-result/component/guidedialog/guidedialog.js";define("food/pages/mt/pay-result/component/guidedialog/guidedialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../../common/index.js");Component({properties:{},data:{show:!1,btnInfo:{}},methods:{hideDialog:function(){this.setData({show:!1})},showDialog:function(o){var t=o.rect;this.setData({show:!0,btnInfo:t})},onTapBtn:function(){var t=this.data.btnInfo.dataset||{},a=t.url,i=t.mc;if(a){var n=getApp().globalData||{},c=n.appid,e=n.appId,d=n.mt_localCity,s=d&&d.id||"",p="".concat(encodeURIComponent("".concat(a,"&appid=").concat(c||e||"wxde8ac0a21135c07d","&locCityId=").concat(s)),"&f_userId=1&f_ci=1&f_pos=1&f_openId=1");(0,o.foodModuleClick)(i||"b_meishi_219j143v_mc",{},{cid:"c_meishi_muloxd4i"}),o.commonUtil.gotoWebview(p,!0,!0,!0,!1)}}}});
},{isPage:false,isComponent:true,currentFile:'food/pages/mt/pay-result/component/guidedialog/guidedialog.js'});require("food/pages/mt/pay-result/component/guidedialog/guidedialog.js");