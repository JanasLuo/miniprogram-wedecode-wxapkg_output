$gwx14_XC_163=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_163 || [];
function gz$gwx14_XC_163_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_163_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_163_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_163_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'verifyFalse']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_163_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_163_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_163=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_163=true;
var x=['./pages/showsubs/verify/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_163_1()
var bYCC=e_[x[0]].j
var oZCC=_v()
_(r,oZCC)
if(_oz(z,0,e,s,gg)){oZCC.wxVkey=1
var x1CC=_n('v-mask')
_(oZCC,x1CC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oZCC.wxXCkey=1
oZCC.wxXCkey=3
bYCC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_163";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_163();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/verify/index.wxml'] = [$gwx14_XC_163, './pages/showsubs/verify/index.wxml'];else __wxAppCode__['pages/showsubs/verify/index.wxml'] = $gwx14_XC_163( './pages/showsubs/verify/index.wxml' );
	;__wxRoute = "pages/showsubs/verify/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/verify/index.js";define("pages/showsubs/verify/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../scripts/show/user"),n=(e=t)&&e.__esModule?e:{default:e},r=getApp(),a="https://wx.maoyan.com/maoyansh/myshow/ajax";require("../../../scripts/store");r.MoviePage({data:{performanceName:"",id:null,buttonTip:"获取校验码",mobileNo:"",smsCode:"",sendSmsDisable:!1,count:0,verifyFalse:!1,memberType:""},onLoad:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,o){try{var i=t[a](o),s=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function a(){var o,i,s,u;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,require.async("../../show/detail/scripts/error").then((function(e){Object.assign(t,e)}));case 2:return o=e.id,t.setData({options:e,isLoading:!0,id:o}),t.user=(0,n.default)(r.$user)||{},wx.showLoading({title:"加载中"}),a.prev=6,a.next=9,t.getPerformanceInfo(o);case 9:a.next=17;break;case 11:a.prev=11,a.t0=a.catch(6),i="unknown",-1!==a.t0.message.indexOf("server")&&(i="server"),-1!==a.t0.message.indexOf("request:fail")&&(i="network"),t.setData({isErr:!0,errType:i});case 17:return a.prev=17,s=t,u=t.data.errType,t.setData({isLoading:!1},(function(){var e=void 0;"unknown"===u&&(e="loadUnknownError"),"server"===u&&(e="loadUnknownError"),"network"===u&&(e="loadNetworkError"),"noError"===u&&(e="noError"),wx.hideLoading(),s.errorHandler(e)})),a.finish(17);case 22:case"end":return a.stop()}}),a,t,[[6,11,17,22]])})))()},getPerformanceInfo:function(e){var t=this;return r.request().get(a+"/project/mini/"+e).query({token:this.user.token,sellChannel:7}).end().then((function(e){var n=e.body,r=n.code,a=n.data;if(200===r&&a){var o=a.projectName,i=a.memberType;return t.setData({performanceName:o,memberType:i?"专属会员":"主办方特定的会员"}),a}throw new Error("server error")})).catch((function(e){throw t.setData({isLoading:!1}),e}))},mobileInput:function(e){this.setData({inputMobile:e.detail.value})},codeInput:function(e){this.setData({smsCode:e.detail.value})},getSms:function(e){var t=this,n=this.data,o=n.inputMobile,i=n.id;this.verifyInput(o)&&(this.setData({sendSmsDisable:!0}),wx.showLoading(),r.request().post(a+"/fans/sms/"+o).query({mobileNo:o,projectId:i,sellChannel:7,token:this.user.token}).end().then((function(e){var n=e.body,r=n.code,a=n.msg;wx.hideLoading(),200===r?(t.toast("校验码已发送"),t.countDown()):(t.toast(a),t.setData({sendSmsDisable:!1}))})))},verifyInput:function(e,t){return e&&/^1\d{10}$/.test(e)?!(!t&&void 0!==t&&void 0!==t&&(this.toast("请输入校验码"),1)):(this.toast("请输入正确手机号"),!1)},countDown:function(){var e=this;if(0===this.data.count){var t=this,n=60;this.setData({count:n}),this.timer=setInterval((function(){n-=1,e.setData({count:n},(function(){if(0===n){clearInterval(t.timer);var r=e.data.inputMobile,a=r&&11===r.length;e.setData({sendSmsDisable:!a,buttonTip:"重新获取"})}}))}),1e3)}},submit:function(){var e=this,t=this.data,n=t.inputMobile,o=t.smsCode,i=t.id;this.verifyInput(n,o)&&(this.setData({sendSmsDisable:!0}),wx.showLoading(),r.request().post(a+"/fans/qualification/"+n).query({mobileNo:n,validCode:o,projectId:i,sellChannel:7,token:this.user.token}).end().then((function(t){var n=t.body,r=n.code,a=n.msg;wx.hideLoading(),200===r?(e.toast("校验成功，你有购买资格"),setTimeout((function(){wx.navigateBack({delta:1})}),3e3)):4001===r?e.setData({verifyFalse:!0}):wx.showToast({title:a,icon:"none"})})))},cancel:function(){this.setData({verifyFalse:!1}),wx.navigateBack({delta:1})},reWrite:function(){this.setData({verifyFalse:!1,smsCode:"",inputMobile:"",buttonTip:"获取验证码",sendSmsDisable:!1})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/verify/index.js'});require("pages/showsubs/verify/index.js");