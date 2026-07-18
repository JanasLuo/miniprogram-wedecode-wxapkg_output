$gwx48_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_0 || [];
function gz$gwx48_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_0=true;
var x=['./pages/wallet/adultInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_0_1()
var oB=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wallet/adultInfo/index.wxml'] = [$gwx48_XC_0, './pages/wallet/adultInfo/index.wxml'];else __wxAppCode__['pages/wallet/adultInfo/index.wxml'] = $gwx48_XC_0( './pages/wallet/adultInfo/index.wxml' );
	;__wxRoute = "pages/wallet/adultInfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wallet/adultInfo/index.js";define("pages/wallet/adultInfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../cwx/cwx.js"),a=require("../common/util.js"),s=require("../common/model.js");(0,e.CPage)({pageId:"10650071770",submitTags:{name:!1,idCard:!1},optionsData:{token:""},data:{focusKey:0,inputKeys:{},submitpend:!1,navbarData:{customBack:!0,showCapsule:!1}},onLoad:function(s){var i=s.data||s;this.optionsData.token=i.token||"",this.myPage=e.cwx.getCurrentPage(),this.myPage.ubtTrace("133166",t({type:"c_payWallet_pageLoad"},i)),(0,a.sendUbt)({key:"c_payWallet_pageLoad",type:"info",chainName:"adultInfo-onload-data",desc:"监护人页onLoad"})},onUnload:function(){(0,a.sendUbt)({key:"c_wallet_protectorcheck_back",type:"info",chainName:"adultInfo-onload-data",desc:"监护人信息回退"}),this.myPage.ubtTrace("204620",{type:"c_wallet_protectorcheck_back",val:"监护人信息回退"})},onBack:function(){wx.j("GJK"),e.cwx.showModal({content:"您确认放弃验证监护人身份信息吗？",confirmText:"执意放弃",cancelText:"继续验证",showCancel:!0,success:function(t){wx.j("tTK"),t.confirm&&e.cwx.navigateBack()}})},focusAction:function(t){wx.j("6vT");var e=Number(t.target.dataset.key);this.dKeys=this.data.focusKey,(this.dKeys&e)!=e&&this.setData({focusKey:e+this.dKeys})},blurAction:function(t){wx.j("hgX");var e=t.detail.value.length,s=Number(t.target.dataset.key);e>0?(2!=s||this.submitTags.idCard||a.util.showToast("请输入正确的证件号码"),(this.dKeys&s)!=s&&(this.dKeys=this.dKeys+s)):(1==s&&a.util.showToast("请输入您的真实姓名"),2==s&&a.util.showToast("请输入证件号码"),(this.dKeys&s)==s&&(this.dKeys=this.dKeys-s)),this.setData({focusKey:this.dKeys})},bindKeyInput:function(t){wx.j("eVj");var e=!1,s=t.detail.value,i=t.target.dataset.key,n=this.data.inputKeys,o=Object.assign(n,{});if(o[i]=s,"1"==i)s.replace(/(^\s*)|(\s*$)/g,"").length>1?this.submitTags.name=!0:this.submitTags.name=!1;else if("2"==i){var c=a.util.checkIDCard(s);this.submitTags.idCard=!!c,n[i]=a.util.idCardEvent(s)}var u=this.submitTags,d=u.name,r=u.idCard;d&&r&&(e=!0),this.setData({inputKeys:o,submiting:e})},doSubmit:function(){wx.j("n6y"),this.myPage.ubtTrace("204621",{type:"c_wallet_protectorcheck_submit",val:"提交按钮"}),(0,a.sendUbt)({key:"c_wallet_protectorcheck_submit",type:"info",chainName:"doSubmit adult",desc:"提交监护人信息"}),this.formSubmiting()},formSubmiting:function(){wx.j("gzJ");var t=this,i=t.data,n=i.submiting,o=i.inputKeys,c=t.optionsData.submitpend;if(n&&!c){t.optionsData.submitpend=!0;var u=o[2]||"",d=e.cwx.util.base64Encode(u.replace(/\s/g,"")),r={token:this.optionsData.token,userName:o[1].replace(/(^\s*)|(\s*$)/g,""),idNo:d,idType:1,scene:1};(0,s.WalletSetAdultModel)(r,{onSuccess:function(){var s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("Ym8"),a.util.hideLoading(),t.optionsData.submitpend=!1;var i=e.cwx.getCurrentPage();if(0==s.rc){var n="认证成功",o={success:!0};(0,a.sendUbt)({key:"ctripwechatmini_adult_success",type:"info",chainName:"ctripwechatmini_adult_success",desc:"监护人验证成功"}),a.util.showToast(n,"success",(function(){wx.j("Vnj"),t.getOpenerEventChannel().emit("onAdultSuccess",{data:"test"}),i.navigateBack(o)}))}else{t.setData({showModal:!1,submiting:!1});var c=s.rmsg||"系统异常，请稍后重试！-E10";a.util.showModal(c)}},onError:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("Tzt"),a.util.hideLoading(),t.optionsData.submitpend=!1,t.setData({modelSubmit:!1,realNamed:!0});var s=e.rmsg||"系统异常，请稍后重试！-E06";a.util.showModal(s),(0,a.sendUbt)({type:"warning",level:"p2",chainName:"c_payWallet_adult_submitfail",desc:"监护人验证实名信息服务返回失败",extend:{desc:"服务返回信息："+JSON.stringify(e)}})}})}}});
},{isPage:true,isComponent:true,currentFile:'pages/wallet/adultInfo/index.js'});require("pages/wallet/adultInfo/index.js");