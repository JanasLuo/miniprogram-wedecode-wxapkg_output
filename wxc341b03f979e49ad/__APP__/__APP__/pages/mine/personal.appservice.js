$gwx_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_120 || [];
function gz$gwx_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'list-item'])
Z(z[1])
Z([[7],[3,'desc']])
Z([[7],[3,'img']])
Z([3,'list-group'])
Z([[9],[[8],'img',[[7],[3,'avatarurl']]],[[8],'title',[1,'头像']]])
Z(z[1])
Z([[9],[[8],'desc',[[7],[3,'username']]],[[8],'title',[1,'用户名']]])
Z(z[1])
Z([[9],[[8],'desc',[[7],[3,'mobile']]],[[8],'title',[1,'手机号']]])
Z(z[1])
Z([3,'onLogout'])
Z([3,'logout-btn'])
Z([3,'退出账号'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_120=true;
var x=['./pages/mine/personal.wxml'];d_[x[0]]={}
d_[x[0]]["list-item"]=function(e,s,r,gg){
var z=gz$gwx_XC_120_1()
var b=x[0]+':list-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mine/personal.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',2,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_120_1()
var lACB=_n('view')
_rz(z,lACB,'class',0,e,s,gg)
var aBCB=_n('view')
_rz(z,aBCB,'class',5,e,s,gg)
var tCCB=_v()
_(aBCB,tCCB)
var eDCB=_oz(z,7,e,s,gg)
var bECB=_gd(x[0],eDCB,e_,d_)
if(bECB){
var oFCB=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
tCCB.wxXCkey=3
bECB(oFCB,oFCB,tCCB,gg)
gg.f=cur_globalf
}
else _w(eDCB,x[0],1,446)
var xGCB=_v()
_(aBCB,xGCB)
var oHCB=_oz(z,9,e,s,gg)
var fICB=_gd(x[0],oHCB,e_,d_)
if(fICB){
var cJCB=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
xGCB.wxXCkey=3
fICB(cJCB,cJCB,xGCB,gg)
gg.f=cur_globalf
}
else _w(oHCB,x[0],1,516)
var hKCB=_v()
_(aBCB,hKCB)
var oLCB=_oz(z,11,e,s,gg)
var cMCB=_gd(x[0],oLCB,e_,d_)
if(cMCB){
var oNCB=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
hKCB.wxXCkey=3
cMCB(oNCB,oNCB,hKCB,gg)
gg.f=cur_globalf
}
else _w(oLCB,x[0],1,588)
var lOCB=_mz(z,'logout-button',['bind:logout',12,'customClass',1,'text',2],[],e,s,gg)
_(aBCB,lOCB)
_(lACB,aBCB)
_(r,lACB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mine/personal.wxml'] = [$gwx_XC_120, './pages/mine/personal.wxml'];else __wxAppCode__['pages/mine/personal.wxml'] = $gwx_XC_120( './pages/mine/personal.wxml' );
	;__wxRoute = "pages/mine/personal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mine/personal.js";define("pages/mine/personal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../adapter/index.js"),r=e(require("../../api/current-limiting-utils.js")),i=require("../../actions/user.js"),u=require("../../api/analytics.js"),o=u.manual_pv,s=u.event,c=require("../../utils/mix.js"),l=require("./log.js"),p=require("../../api/index.js").getMyAccountInfo,d=require("../base.js"),m=require("../../weapp-redux/index.js").connect,f=d({data:{avatarurl:"",username:"",mobile:""},getAccountInfo:function(){var e=this;return a(t().mark((function a(){var n,i,u,o,s,c,l,d,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),n={hasLogin:!1,avatarurl:"",username:"",mobile:""},t.prev=2,t.next=5,p({userToken:e.data.token});case 5:i=t.sent,u=i.code,o=i.avatarurl,s=i.username,c=i.mobile,e.loading(!1),0===u?(l="https://p0.meituan.net/waimaiwxapp/3a057d48536606aaaaa3c0c64ba5e5c92741.png",o&&(l=o),e.setData({avatarurl:l,username:s,mobile:c})):e.setData(n),t.next=21;break;case 14:t.prev=14,t.t0=t.catch(2),d=t.t0.code,m=t.t0.message,t.t0.data,d&&0!==d&&401!==d?wx.showToast({title:(0,r.default)(d,m),icon:"none",duration:2e3}):wx.showToast({title:(0,r.default)(d,"网络服务异常，请稍后再试~"),icon:"none",duration:2e3}),e.setData(n);case 21:case"end":return t.stop()}}),a,null,[[2,14]])})))()},onShareAppMessage:function(){return{path:"/pages/index/index?from=wxapp_mine&us=16011"}},onLogout:function(e){s({event_type:"click",val_bid:"b_waimai_6axhs8k7_mc"});var t=(e||{}).detail;t&&t.status&&(this.exitUser(),n.eventBus.fire("user:logout"),wx.navigateBack({delta:1}))},onLoad:function(){this.isClickLogout=!1,this.getAccountInfo()},onShow:function(){o({c_id:"c_waimai_dgm5llmc"})}});(0,n.InitPage)(c(f,m((function(e){return{open_id:e.user.open_id,token:e.user.token}}),(function(e){return{exitUser:function(t){e((0,i.exit)(t))}}})),l));
},{isPage:true,isComponent:true,currentFile:'pages/mine/personal.js'});require("pages/mine/personal.js");