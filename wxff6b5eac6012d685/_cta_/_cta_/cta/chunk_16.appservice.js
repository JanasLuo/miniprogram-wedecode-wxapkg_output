$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'childList']])
Z([3,'index'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'updateYear']]],[[2,'!='],[[6],[[7],[3,'item']],[3,'updateYear']],[[7],[3,'currentYear']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./cta/pages/miniTennisAthList/miniTennisAthList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var eDD=_v()
_(r,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_v()
_(oHD,cJD)
if(_oz(z,2,xGD,oFD,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
return oHD
}
eDD.wxXCkey=2
_2z(z,0,bED,e,s,gg,eDD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniTennisAthList/miniTennisAthList.wxml'] = [$gwx8_XC_8, './cta/pages/miniTennisAthList/miniTennisAthList.wxml'];else __wxAppCode__['cta/pages/miniTennisAthList/miniTennisAthList.wxml'] = $gwx8_XC_8( './cta/pages/miniTennisAthList/miniTennisAthList.wxml' );
	;__wxRoute = "cta/pages/miniTennisAthList/miniTennisAthList";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniTennisAthList/miniTennisAthList.js";define("cta/pages/miniTennisAthList/miniTennisAthList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),i=require("../../../utils/util"),e=getApp();Page({data:{childList:[]},view:function(t){var i=t.currentTarget.dataset.index,e=this.data.childList[i];wx.navigateTo({url:"../../pages/miniTennisRegistChild/miniTennisRegistChild?from=modify",success:function(t){t.eventChannel.emit("acceptDataFromMiniTennisRegistChild",e)}})},modifyBtnAction:function(t){var i=t.currentTarget.dataset.index,e=this.data.childList[i];wx.navigateTo({url:"../../pages/miniTennisRegistChild/miniTennisRegistChild?from=modify",success:function(t){t.eventChannel.emit("acceptDataFromMiniTennisRegistChild",e)}})},unBindChild:function(t){var i=t.currentTarget.dataset.index,e=this.data.childList[i],n=e.id,a="是否确认删除运动员"+e.name,o=this;wx.showModal({title:a,content:"",cancelText:"再想想",confirmText:"删除",confirmColor:"#f00606",complete:function(t){t.cancel,t.confirm&&o.delChild(n,i)}})},delChild:function(n,a){var o=wx.getStorageSync("openId"),s=this;i.post(e.globalData.url+"tp-base/api/mini-member-info/delChild/"+o+"/"+n,{},(function(i){console.log("删除孩子=====>",i),200==i.data.code?(t.showSucAction("删除成功"),s.data.childList.splice(a,1),s.setData({childList:s.data.childList})):t.showFaileAction(i.data.msg)}))},getChildList:function(){var n=wx.getStorageSync("openId"),a=this;i.requestGet(e.globalData.url+"tp-base/api/mini-member-info/myChild/"+n,{},(function(i){if(console.log("孩子列表=====>",i),200==i.data.code){var e=i.data.data?i.data.data:[];e.length>0&&(e.forEach((function(t){t.updateYear=t.lastUpdateCityTime?t.lastUpdateCityTime.substring(0,4):""})),a.setData({childList:e}))}else t.showFaileAction(i.data.msg)}))},onLoad:function(t){var i=(new Date).getFullYear();this.setData({currentYear:i}),this.getChildList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniTennisAthList/miniTennisAthList.js'});require("cta/pages/miniTennisAthList/miniTennisAthList.js");