$gwx_XC_141=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_141 || [];
function gz$gwx_XC_141_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_141_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_141_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_141_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'error']])
Z(z[0])
Z([3,'form__control-area'])
Z([3,'payment-institution__icon'])
Z([3,'/miniprogram/icon/icon-alipay.png'])
Z([[2,'>'],[[6],[[7],[3,'wallet']],[3,'freezeBalance']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_141_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_141_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_141=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_141=true;
var x=['./pages/coachWorkbench/withdraw/withdraw.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_141_1()
var oLJB=_mz(z,'toptips',['msg',0,'show',1],[],e,s,gg)
_(r,oLJB)
var cMJB=_n('view')
_rz(z,cMJB,'class',2,e,s,gg)
var lOJB=_mz(z,'oss-image',['class',3,'url',1],[],e,s,gg)
_(cMJB,lOJB)
var oNJB=_v()
_(cMJB,oNJB)
if(_oz(z,5,e,s,gg)){oNJB.wxVkey=1
}
oNJB.wxXCkey=1
_(r,cMJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_141";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_141();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coachWorkbench/withdraw/withdraw.wxml'] = [$gwx_XC_141, './pages/coachWorkbench/withdraw/withdraw.wxml'];else __wxAppCode__['pages/coachWorkbench/withdraw/withdraw.wxml'] = $gwx_XC_141( './pages/coachWorkbench/withdraw/withdraw.wxml' );
	;__wxRoute = "pages/coachWorkbench/withdraw/withdraw";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coachWorkbench/withdraw/withdraw.js";define("pages/coachWorkbench/withdraw/withdraw.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a,e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("@/request/trade-server"),n=(a=require("async-validator"))&&a.__esModule?a:{default:a};var o=require("@/utils/util").throttle,c=0,r=new n.default({account:{type:"object",required:!0,fields:{accountName:{required:!0,message:"请输入真实姓名"},accountNumber:{required:!0,message:"请输入提现账户"}}},amount:{required:!0,validator:function(a,e,t){""!==e&&null!==e||t("请输入提现金额"),e>c&&t("输入的金额超过可提现金额"),e<.1&&t("单次提现金额需大于或等于0.1元"),e>2e4&&t("单次提现金额不能大于20000元"),t()}}});Page({data:{wallet:{accountBalance:0,availableBalance:0,freezeBalance:0},form:{account:{accountType:"ALI_PAY",accountName:"",accountNumber:""},amount:0},error:"",confirmButtonDisabled:!1},onLoad:function(a){},onShow:function(){this.getWalletData()},onKeyInput:function(a){var t=a.currentTarget.dataset.field;this.setData(e({},"form.".concat(t),a.detail.value))},getWalletData:function(){var a=this;(0,t.reqWalletData)().then((function(e){var t=e.data;c=t.availableBalance,a.setData({wallet:{accountBalance:t.accountBalance||0,availableBalance:t.availableBalance||0,freezeBalance:t.freezeBalance||0}})}))},onConfirmWithdraw:o((function(){var a=this;this.setData({confirmButtonDisabled:!0});var e=this.data.form;r.validate(e).then((function(){wx.showLoading({title:"正在提交..."}),(0,t.reqWithdrawalAmount)(e).then((function(){a.setData({confirmButtonDisabled:!1}),wx.showModal({title:"提示",content:"申请成功，款项将在72小时内到账",showCancel:!1,success:function(a){a.confirm&&wx.navigateTo({url:"/pages/coachWorkbench/wallet/wallet"})}}),a.getWalletData()})).catch((function(){wx.hideLoading(),a.setData({confirmButtonDisabled:!1})}))})).catch((function(e){var t=e.errors;a.setData({error:t[0].message,confirmButtonDisabled:!1})}))}),500),onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/coachWorkbench/withdraw/withdraw.js'});require("pages/coachWorkbench/withdraw/withdraw.js");