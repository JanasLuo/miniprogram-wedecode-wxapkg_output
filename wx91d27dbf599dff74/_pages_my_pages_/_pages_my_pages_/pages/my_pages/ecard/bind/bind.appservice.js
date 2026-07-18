$gwx18_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_31 || [];
function gz$gwx18_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getNavInfo'])
Z([[7],[3,'navBarData']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'modalInfoData']],[3,'show']])
Z([3,'onConfirm'])
Z([[7],[3,'modalInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_31=true;
var x=['./pages/my_pages/ecard/bind/bind.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_31_1()
var f1N=e_[x[0]].i
_ai(f1N,x[1],e_,x[0],1,1)
var h3N=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
_(r,h3N)
var o4N=_v()
_(r,o4N)
var c5N=_oz(z,3,e,s,gg)
var o6N=_gd(x[0],c5N,e_,d_)
if(o6N){
var l7N=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
o4N.wxXCkey=3
o6N(l7N,l7N,o4N,gg)
gg.f=cur_globalf
}
else _w(c5N,x[0],24,14)
var c2N=_v()
_(r,c2N)
if(_oz(z,4,e,s,gg)){c2N.wxVkey=1
var a8N=_mz(z,'modal-info',['bind:confirm',5,'modalInfoData',1],[],e,s,gg)
_(c2N,a8N)
}
c2N.wxXCkey=1
c2N.wxXCkey=3
f1N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/ecard/bind/bind.wxml'] = [$gwx18_XC_31, './pages/my_pages/ecard/bind/bind.wxml'];else __wxAppCode__['pages/my_pages/ecard/bind/bind.wxml'] = $gwx18_XC_31( './pages/my_pages/ecard/bind/bind.wxml' );
	;__wxRoute = "pages/my_pages/ecard/bind/bind";__wxRouteBegin = true;__wxAppCurrentFile__="pages/my_pages/ecard/bind/bind.js";define("pages/my_pages/ecard/bind/bind.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}function e(t){for(var e=getCurrentPages(),n=0,a=e.length;n<a;n++)if(e[n].__route__==t)return!0}var n=t(require("../../../../common/toast/toast.js")),a=t(require("../../models/ecard_data")),o=require("../../../../bases/page.js"),i=require("../common/utils.js"),r=getApp(),s=r.debug("E卡绑定页"),c=/[\W_]/g;new o.JDPage({data:{cardKey:"",isSubmitting:!1,modalIsShow:!1,navBarData:{pageKey:"ecard_bind",isShowCapsule:!0,title:"绑定礼品卡"},navHeight:0,modalInfoData:{}},modalShow:function(){var t={show:!0,title:"绑定提示",content:[{subTitle:"1、礼品卡密码",subContent:["密码是16位大写英文字母及数字的组合"]},{subTitle:"2、密码获取方式",subContent:["实体卡密码：刮开卡片背面图层即可查看","电子卡密码：订单详情页内查看"]},{subTitle:"3、请在英文输入法下输入卡密码"}],confirmText:"我知道了"};this.setData({modalInfoData:t})},onConfirm:function(){this.setData({modalInfoData:{show:!1}})},handleInput:function(t){var e=t.detail.value.replace(c,"").replace(/....(?=.)/g,"$&-").toUpperCase();return this.setData({cardKey:e}),e},submit:function(){var t=this,n=this;this.data.isSubmitting||(this.data.cardKey.replace(c,"").length<16?this.showErrorToast("请输入16位完整卡密码"):this.data.cardKey.replace(c,"").length>16?this.showErrorToast("请在英文输入法下输入卡密"):(this.setData({isSubmitting:!0}),this.showLoading(),this.validateUserPinState().then(function(o){if(o)return a.bindCard(t.data.cardKey).then(function(a){var o=a.isSuccess,i=a.message;o?wx.showModal({content:"绑定成功",showCancel:!1,success:function(t){t.confirm&&(e("pages/pay/index/index")?(r.event.emit("updateEcard"),wx.navigateBack()):n.$goto("/pages/my_pages/ecard/index/index",{},"redirectTo"))}}):t.showErrorToast(i)})}).catch(function(e){s("submit().error",e),t.showErrorToast("绑定失败，请稍后重试")}).then(function(){t.setData({isSubmitting:!1}),t.hideLoading()})))},validateUserPinState:function(){var t=this;return a.getPinFlw("721194669").then(function(e){var n=e.state;if(0==n)return!0;var a=encodeURIComponent("绑定礼品卡"),o=encodeURIComponent("/pages/my_pages/ecard/bind/bind"),r=encodeURIComponent("721194669");e.url=(0,i.addUrlParam)(e.url,{returnText:a,returnUrl:o,sceneid:r}),3!=n?wx.showModal({content:"您当前登录的是临时京东账号，绑定礼品卡需先登录或注册正式京东账号。",success:function(n){n.confirm&&t.$goto("/pages/h5/index",{url:e.url})}}):wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。",confirmText:"切换账号",success:function(n){n.confirm&&t.changeAccount(e)}})})},clearTextContent:function(){this.setData({cardKey:""})},showErrorToast:function(t){n.show({icon:n.ICON.ERROR,content:t,duration:2e3})},showLoading:function(){wx.showToast({title:"加载中...",icon:"loading",duration:1e5})},hideLoading:function(){wx.hideToast()},changeAccount:function(t){var e=this,o="";if(t&&Array.isArray(t.otherPin)&&t.otherPin.some(function(t){if(0==t.defaultFlag)return o=t.pin,!0}),!o)return wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号。",success:function(t){}}),!1;a.switchAccount({expectPin:o}).then(function(){n.show({icon:n.ICON.SUCCESS,content:"您已切换至正式京东账号"+o,duration:2e3}),setTimeout(function(){e.$goto("/pages/my_pages/ecard/bind/bind",{},"redirectTo")},800)}).catch(function(t){wx.showModal({content:"您当前账号为临时京东账号，需切换至正式京东账号。请至[微信-发现-购物-个人中心-账号管理]切换账号",success:function(t){}})})},getNavInfo:function(t){this.setData({navHeight:t.detail.navHeight})}});
},{isPage:true,isComponent:true,currentFile:'pages/my_pages/ecard/bind/bind.js'});require("pages/my_pages/ecard/bind/bind.js");