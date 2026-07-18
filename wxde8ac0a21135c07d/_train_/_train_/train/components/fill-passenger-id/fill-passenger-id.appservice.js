$gwx97_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_5 || [];
function gz$gwx97_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'fillPassengerInfo']],[3,'isShowFillPassengerModal']])
Z([3,'modal-content'])
Z([3,'showPayDetailHandler'])
Z([3,'close-icon'])
Z([3,'https://p0.meituan.net/travelcube/38d3f9637ec07438cd65d4de4c4323961719.png'])
Z([3,'fill-container'])
Z([[7],[3,'showErrorMessage']])
Z([3,'clearPhoneHandler'])
Z([3,'clear'])
Z([3,'https://p0.meituan.net/travelcube/83ca764bd3fc487f806f096521813b3c361.png@32w_32h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_5=true;
var x=['./train/components/fill-passenger-id/fill-passenger-id.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_5_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',1,e,s,gg)
var t1=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(aZ,t1)
var e2=_n('view')
_rz(z,e2,'class',5,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,6,e,s,gg)){b3.wxVkey=1
}
var o4=_mz(z,'image',['bindtap',7,'class',1,'src',2],[],e,s,gg)
_(e2,o4)
b3.wxXCkey=1
_(aZ,e2)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxml'] = [$gwx97_XC_5, './train/components/fill-passenger-id/fill-passenger-id.wxml'];else __wxAppCode__['train/components/fill-passenger-id/fill-passenger-id.wxml'] = $gwx97_XC_5( './train/components/fill-passenger-id/fill-passenger-id.wxml' );
	;__wxRoute = "train/components/fill-passenger-id/fill-passenger-id";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/fill-passenger-id/fill-passenger-id.js";define("train/components/fill-passenger-id/fill-passenger-id.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,s=e(require("../../common/utils")),r=require("../../common/request"),t=e(require("../../../npm/crypto-js/aes.js")),a=e(require("../../../npm/crypto-js/enc-utf8.js")),n=e(require("../../../npm/crypto-js/pad-pkcs7.js")),i=e(require("../../common/lx")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0});Component({behaviors:[],properties:{fillPassengerInfo:{type:Object,value:{}}},data:{fillPassengerIdNo:"",showErrorMessage:!1},methods:{showPayDetailHandler:function(){this.triggerEvent("showFillPassengerId")},submitOrderHandler:function(){var e=this.data,t=e.fillPassengerIdNo,a=e.fillPassengerInfo.passenger||{};if(s.default.identityCodeValid(t)){var n={passengers:this.AESEncrypt(JSON.stringify([{passengerName:a.passenger_name,passengerIdNo:t,passengerIdTypeCode:a.passenger_id_type_code}]))};r.trainNetWork.post("/passenger/realNameAuth",n,{showBusinessError:!1,extractData:!1,query:n}).then((function(e){if(e&&0!==e.status)return o.showToast({title:e.message||"验证失败",icon:"none"}),void i.default.moduleClick("b_traffic_p4le6ure_mc",{result:e.status});i.default.moduleClick("b_traffic_p4le6ure_mc",{result:1})})),this.setData({fillPassengerIdNo:""}),this.triggerEvent("fillPassengerIdNo",t)}else this.setData({showErrorMessage:!0})},clearPhoneHandler:function(){this.setData({fillPassengerIdNo:""})},inputHanler:function(e){var s=e.detail.value||"";this.setData({fillPassengerIdNo:s.trim()})},handlePersonPhoneBlur:function(){this.data.fillPassengerIdNo||this.setData({showErrorMessage:!0})},AESEncrypt:function(e){var s=a.default.parse("oHpM:Wg-1wgJoUEg"),r=a.default.parse("8jq1gbW=l~b5c?yt"),i=a.default.parse(e);return t.default.encrypt(i,s,{iv:r,padding:n.default}).toString()}}});
},{isPage:false,isComponent:true,currentFile:'train/components/fill-passenger-id/fill-passenger-id.js'});require("train/components/fill-passenger-id/fill-passenger-id.js");