$gwx53_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_55 || [];
function gz$gwx53_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'show']]])
Z([3,'hideDialog'])
Z([3,'aspectFill'])
Z([3,'https://p1.meituan.net/codeman/24b8f511923dd75a06323a38ed930e4c1317.png'])
Z([[7],[3,'isShowMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_55=true;
var x=['./food/pages/mt/order-detail/components/codedialog/codedialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_55_1()
var eDR=_n('view')
_rz(z,eDR,'hidden',0,e,s,gg)
var oFR=_mz(z,'image',['bindtap',1,'mode',1,'src',2],[],e,s,gg)
_(eDR,oFR)
var bER=_v()
_(eDR,bER)
if(_oz(z,4,e,s,gg)){bER.wxVkey=1
}
bER.wxXCkey=1
_(r,eDR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/order-detail/components/codedialog/codedialog.wxml'] = [$gwx53_XC_55, './food/pages/mt/order-detail/components/codedialog/codedialog.wxml'];else __wxAppCode__['food/pages/mt/order-detail/components/codedialog/codedialog.wxml'] = $gwx53_XC_55( './food/pages/mt/order-detail/components/codedialog/codedialog.wxml' );
	;__wxRoute = "food/pages/mt/order-detail/components/codedialog/codedialog";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/order-detail/components/codedialog/codedialog.js";define("food/pages/mt/order-detail/components/codedialog/codedialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../../npm/@mtfe/mt-weapp-qrcode/index.js")),t=require("../../../../../fw/core/index.js"),o=require("../../../../../common/index.js"),r=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0});Component({properties:{isShowRiskMask:{type:Boolean,default:!1,observer:"onIsShowRiskMaskChange"},riskPrompt:{type:String,default:"",observer:"onRiskPromptChange"}},data:{show:!1,qrCodeSrc:"",barCodeSrc:"",isShowMask:!1,riskPromptText:"您好，该功能用于到店消费时使用，请不要将订单券码发送给他人。"},methods:{onIsShowRiskMaskChange:function(e){e&&this.setData({isShowMask:e})},onRiskPromptChange:function(e){e&&this.setData({riskPromptText:e})},convert_length:function(e){var t=r.getSystemInfoSync().windowWidth;return Math.round(t*e/750)},hideDialog:function(){var e=this;this.setData({show:!1},(function(){e.triggerEvent("qrCodeHide")}))},showDialog:function(i){var n=this,s=i.qrCode,a=void 0===s?"":s,h=i.barCode,d=void 0===h?"":h;if(a||d){this.qrCodeUtil=new e.default("qr-code-image",{width:this.convert_length(345),height:this.convert_length(345),usingIn:this}),this.qrCodeUtil.makeCode(a,{},(function(){(0,t.metricReport)("food-qr-code",1)}));var c=r.createCanvasContext("barcode",this);c.rotate(90*Math.PI/180),c.translate(0,-this.convert_length(85)),o.barcode.code128(c,d,this.convert_length(345),this.convert_length(85)).then((0,t.metricReport)("food-br-code",1)).catch((function(e){(0,t.metricReport)("food-br-code",0),(0,t.errorReport)("food-br-code",e)})),this.setData({show:!0},(function(){n.triggerEvent("qrCodeShow")}))}},onRiskBtnPress:function(){var e=this;this.setData({isShowMask:!1},(function(){e.triggerEvent("maskHide")}))}}});
},{isPage:false,isComponent:true,currentFile:'food/pages/mt/order-detail/components/codedialog/codedialog.js'});require("food/pages/mt/order-detail/components/codedialog/codedialog.js");