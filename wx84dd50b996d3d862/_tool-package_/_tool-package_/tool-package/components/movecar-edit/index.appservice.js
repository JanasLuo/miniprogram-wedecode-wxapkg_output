$gwx10_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_7 || [];
function gz$gwx10_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_7=true;
var x=['./tool-package/components/movecar-edit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_7_1()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/movecar-edit/index.wxml'] = [$gwx10_XC_7, './tool-package/components/movecar-edit/index.wxml'];else __wxAppCode__['tool-package/components/movecar-edit/index.wxml'] = $gwx10_XC_7( './tool-package/components/movecar-edit/index.wxml' );
	;__wxRoute = "tool-package/components/movecar-edit/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/movecar-edit/index.js";define("tool-package/components/movecar-edit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=o(require("../../../utils/debounce.js")),n=o(require("../../../utils/util.js")),i=o(require("../../../requests/request")),u=require("../../../utils/verify");function o(e){return e&&e.__esModule?e:{default:e}}var s="";function c(e){wx.showToast({icon:"none",title:e})}Component({properties:{userPhone:{type:String,value:"",observer:function(e){e&&this.setData({submitPhone:e})}},auth:String,infoId:Number,newEenergy:Boolean,seriesId:String,carNumber:String},data:{codeTimeCount:60,submitCode:"",submitPhone:"",popupShow:!1},methods:{cinSubmitInfo:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value.trim();this.setData(r({},t,a))},getCodeClick:(0,a.default)((function(){var e=this.data.submitPhone,t=n.default.regExpPhone(e);t?c(t):(0,u.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)})),handleSubmitBtn:function(){var r=this;return t(e().mark((function t(){var a,n,o,s,d,l,p,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=r.data,n=a.infoId,o=a.auth,s=a.newEenergy,d=a.carNumber,l=a.seriesId,p=a.submitPhone,h=a.submitCode,getApp().AH_STAT.Event.stat("evt","click","auto_mini_edit_move_car_page_save_click"),!(d.length<7)){e.next=5;break}return c("请输入正确的车牌号"),e.abrupt("return");case 5:return e.next=7,(0,u.smsValidateCodeV2)(p,h);case 7:if(e.sent){e.next=11;break}return c("验证码不正确"),e.abrupt("return");case 11:return e.prev=11,e.next=14,i.default.movecarAddUser({data:{auth:o,phone:p,number_plate:d,series_id:l,info_id:n,new_energy:s}});case 14:if(0===e.sent.returncode){e.next=17;break}return e.abrupt("return");case 17:c("编辑成功"),setTimeout((function(){wx.redirectTo({url:"/tool-package/pages/mycode/index"})}),100),e.next=24;break;case 21:e.prev=21,e.t0=e.catch(11),console.error(e.t0);case 24:case"end":return e.stop()}}),t,null,[[11,21]])})))()},handleUnbindBtn:(0,a.default)(t(e().mark((function t(){var r,a,n,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data,a=r.userPhone,n=r.submitCode,o=r.auth,s=r.infoId,getApp().AH_STAT.Event.stat("evt","click","auto_mini_edit_move_car_page_cancel_sure_click"),e.next=4,(0,u.smsValidateCodeV2)(a,n);case 4:if(e.sent){e.next=8;break}return c("验证码不正确"),e.abrupt("return");case 8:return e.prev=8,e.next=11,i.default.removeCode({data:{auth:o,info_id:s}});case 11:if(0===e.sent.returncode){e.next=14;break}return e.abrupt("return");case 14:c("解绑成功"),wx.redirectTo({url:"/tool-package/pages/movecar-code/index?infoId=".concat(s)}),e.next=21;break;case 18:e.prev=18,e.t0=e.catch(8),console.error(e.t0);case 21:case"end":return e.stop()}}),t,this,[[8,18]])}))),300),focusClick:function(e){s&&clearTimeout(s),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)})},blurClick:function(){var e=this;s&&clearTimeout(s),s=setTimeout((function(){e.setData({focusStatusBottom:0}),clearTimeout(s)}),1e3)},handleOpenUnbindPop:function(){this.setData({popupShow:!0}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_edit_move_car_page_cancel_click"),getApp().AH_STAT.Event.stat("evt","show","auto_mini_edit_move_car_page_cancel_show")},clickMask:function(){this.setData({popupShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/movecar-edit/index.js'});require("tool-package/components/movecar-edit/index.js");