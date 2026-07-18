$gwx_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_1 || [];
function gz$gwx_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-popup'])
Z([[7],[3,'flag']])
Z([[2,'!'],[[7],[3,'imageUrl']]])
Z([[7],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_1=true;
var x=['./component/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_1_1()
var bUB=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,2,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,3,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
_(r,bUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/popup/popup.wxml'] = [$gwx_XC_1, './component/popup/popup.wxml'];else __wxAppCode__['component/popup/popup.wxml'] = $gwx_XC_1( './component/popup/popup.wxml' );
	;__wxRoute = "component/popup/popup";__wxRouteBegin = true;__wxAppCurrentFile__="component/popup/popup.js";define("component/popup/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/util"),e=getApp(),a=function(a,i){var n=a.data,l=new Object;l.title=n.title,l.content=n.content,l.receiveOpenid=wx.getStorageSync("openId"),l.delFlag="0",l.imageUrl=n.imageUrl,l.linkType=n.linkType,l.linkUrl=n.linkUrl,l.systemMsgId=n.id,l.readGenre=i,t.post(e.globalData.url+"tp-base/api/profile/saveNotice",l,(function(t){console.log(t)}))};Component({options:{multipleSlots:!0},properties:{title:{type:String,value:"标题"},content:{type:String,value:"内容"},btn_no:{type:String,value:"取消"},btn_ok:{type:String,value:"确定"}},data:{flag:!0},lifetimes:{attached:function(){var a=this;t.requestGet(e.globalData.url+"tp-base/api/tournamentInfo/systemnotice?rand="+Math.random(),{},(function(t){if(t.data.data&&t.data.data.length>0)for(var e=0;e<t.data.data.length;e++){var i=t.data.data[e];if("Y"==i.popupFlag){a.setData({title:i.title,linkUrl:i.linkUrl,linkType:i.linkType,content:i.content,imageUrl:i.imageUrl,id:i.id,flag:!1});break}}}))},moved:function(){},detached:function(){}},methods:{hidePopup:function(){console.log("hide popup"),this.setData({flag:!this.data.flag})},showPopup:function(){console.log("show popup"),this.setData({flag:!this.data.flag})},_cancel:function(){this.hidePopup(),a(this,"N"),this.triggerEvent("cancel")},_confirm:function(){console.log(this.data),this.hidePopup(),a(this,"Y"),t.requestGet(e.globalData.url+"tp-base/api/adclicklog/onClick",{adId:this.data.id},(function(t){console.log("onClick",t)})),t.gotoLink(this.data.linkUrl,this.data.linkType,this.data.title,this.data.id),console.log("after util.gotoLink"),this.triggerEvent("confirm")}}});
},{isPage:false,isComponent:true,currentFile:'component/popup/popup.js'});require("component/popup/popup.js");