$gwx14_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_42 || [];
function gz$gwx14_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bindMobile']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_42=true;
var x=['./pages/showsubs/components/stock-regsitration/stock-regsitration.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_42_1()
var oLN=_v()
_(r,oLN)
if(_oz(z,0,e,s,gg)){oLN.wxVkey=1
}
oLN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/components/stock-regsitration/stock-regsitration.wxml'] = [$gwx14_XC_42, './pages/showsubs/components/stock-regsitration/stock-regsitration.wxml'];else __wxAppCode__['pages/showsubs/components/stock-regsitration/stock-regsitration.wxml'] = $gwx14_XC_42( './pages/showsubs/components/stock-regsitration/stock-regsitration.wxml' );
	;__wxRoute = "pages/showsubs/components/stock-regsitration/stock-regsitration";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/components/stock-regsitration/stock-regsitration.js";define("pages/showsubs/components/stock-regsitration/stock-regsitration.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();Component({properties:{performanceId:{type:Number},showId:{type:Number},ticketId:{type:Number},ticketUId:{type:String},registPhoneNumber:{type:String},stockoutAjaxUrl:{type:String},mobileAjaxUrl:{type:String},source:{type:Number,value:2},isNewPre:{type:Boolean,value:!1}},data:{preventSubmit:!1,showSuccess:!1,bindMobile:""},attached:function(){this.getUserMobile()},methods:{closeModal:function(e){this.triggerEvent("closeRegistrationEvent",e)},getUserMobile:function(){var e=this,o=this.data.mobileAjaxUrl,n=o||"/maoyansh/myshow/ajax/user/desensitizedMobileNo";t.request().get(n).query({}).header({"content-type":"application/json",token:t.$user.token}).host("myodea").end().then((function(e){return e.body})).then((function(n){if(o?n.success:200===n.code){var r=n.data,i=void 0===r?"":r;e.setData({bindMobile:i||t.$user.mobile})}else e.setData({bindMobile:t.$user.mobile})})).catch((function(o){e.setData({bindMobile:t.$user.mobile})}))},noop:function(){},registrationSubmit:function(o){var n=this,r=o.detail.formId,i=this.data,s=i.performanceId,a=i.ticketId,c=i.showId,u=i.bindMobile,d=i.stockoutAjaxUrl,l=i.source,h=d||"/maoyansh/myshow/ajax/stockout/register",p={performanceId:s,showId:c,ticketClassId:a,sellChannel:7,openId:t.$user.openId,formId:r,avatarUrl:t.getPropSafely("wxUserInfo.avatarUrl",t.$user,"")};d&&(p.source=l||2),this.data.isNewPre&&(p.ticketUId=this.data.ticketUId||null),this.setData({preventSubmit:!0});try{t.request().post(h+"?sellChannel=7&token="+t.$user.token).header("content-type","application/json").send(p).host("myodea").end().then((function(e){return e.body})).then((function(e){var t=(e.attrMaps.mobile,d?e.success:200===e.code);if(wx.hideToast(),setTimeout((function(){return n.setData({preventSubmit:!1})}),1500),!t)throw new Error("error");n.triggerEvent("registrationSuccessEvent",u),wx.showToast({icon:"none",title:"登记成功"}),n.closeModal()})).catch((function(e){wx.showToast({icon:"none",title:"小喵没记住手机号，请再试一下"}),n.triggerEvent("errEvent",{e:e})}))}catch(o){wx.showToast({icon:"none",title:"小喵没记住手机号，请再试一下"}),this.triggerEvent("errEvent",{e:e})}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/components/stock-regsitration/stock-regsitration.js'});require("pages/showsubs/components/stock-regsitration/stock-regsitration.js");