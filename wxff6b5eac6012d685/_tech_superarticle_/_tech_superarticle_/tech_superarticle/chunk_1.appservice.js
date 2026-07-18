$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'Marr']])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'getinfo']],[1,1]])
Z([[7],[3,'close']])
Z([3,'mask-text'])
Z(z[2])
Z([[2,'=='],[[7],[3,'getinfo']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./tech_superarticle/pages/dashang/dashang.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var fE=_v()
_(r,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,2,oH,hG,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return cI
}
fE.wxXCkey=2
_2z(z,0,cF,e,s,gg,fE,'item','index','{{index}}')
var oD=_v()
_(r,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',4,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,6,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oD,aL)
}
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/dashang/dashang.wxml'] = [$gwx1_XC_1, './tech_superarticle/pages/dashang/dashang.wxml'];else __wxAppCode__['tech_superarticle/pages/dashang/dashang.wxml'] = $gwx1_XC_1( './tech_superarticle/pages/dashang/dashang.wxml' );
	;__wxRoute = "tech_superarticle/pages/dashang/dashang";__wxRouteBegin = true;__wxAppCurrentFile__="tech_superarticle/pages/dashang/dashang.js";define("tech_superarticle/pages/dashang/dashang.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp();Page({data:{Marr:[],close:!1,imageSrc:"",imageName:"",money:0,copyright:"",ar_id:null,getinfo:""},loadData:function(t){t.title&&this.setData({imageName:t.title})},updateUserInfo:function(a){var e=this;if(a.target.dataset.other)t.util.getUserInfo((function(a){a.memberInfo?(e.smReward(),e.setData({getinfo:0})):(e.setData({getinfo:1}),t.util.message({title:"获取信息失败！"}))}),a.detail);else{var i=a.target.dataset.id,s=e.data.Marr[i];t.util.getUserInfo((function(a){a.memberInfo?(e.request(s),e.setData({getinfo:0})):(e.setData({getinfo:1}),t.util.message({title:"获取信息失败！"}))}),a.detail)}},onLoad:function(a){if("{}"==JSON.stringify(a))return!1;this.loadData(a);var e=this;t.util.request({url:"entry/wxapp/dashang",cachetime:"0",data:{id:a.id},success:function(a){var i=a.data.data,s=i.appid_title;s?(wx.setNavigationBarTitle({title:s}),t.globalData.navBarTitle=s):wx.setNavigationBarTitle({title:"打赏"}),e.setData({Marr:i.gratuity_money,copyright:i.appid_title,imageSrc:i.gzh_img,ar_id:i.ar_id,getinfo:i.getinfo})}})},wepay:function(t){var a=t.target.id,e=this.data.Marr[a];this.request(e)},otherFn:function(){this.setData({close:!0})},closeFn:function(){this.setData({close:!1})},smReward:function(){var a=this.data.money;a<0?t.util.message({title:"输入金额有误!"}):this.request(a)},request:function(a){t.util.request({url:"entry/wxapp/pay",data:{fee:a,id:this.data.ar_id},cachetime:"0",success:function(a){if(a.data&&a.data.data&&!a.data.errno){var e=a.data.message;wx.requestPayment({timeStamp:a.data.data.timeStamp,nonceStr:a.data.data.nonceStr,package:a.data.data.package,signType:"MD5",paySign:a.data.data.paySign,success:function(a){t.util.request({url:"entry/wxapp/pay_result",cachetime:"0",data:{order:e,code:1},success:function(a){t.util.navigateBack({delta:1})}})},fail:function(a){t.util.request({url:"entry/wxapp/pay_result",cachetime:"0",data:{order:e,code:2},success:function(a){t.util.navigateBack({delta:1})}})}})}},fail:function(t){wx.showModal({title:"系统提示",content:t.data.message?t.data.message:"错误",showCancel:!1,success:function(t){t.confirm}})}})},sumbtn:function(){var t=this.data.ismoney,a=this.data.txmoeny;t?this.request(a):Utils.showModal("请输入正确的金额、谢谢")},inputFn:function(t){var a=t.detail.value;this.setData({money:a})}});
},{isPage:true,isComponent:true,currentFile:'tech_superarticle/pages/dashang/dashang.js'});require("tech_superarticle/pages/dashang/dashang.js");