$gwx6_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_25 || [];
function gz$gwx6_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'foot-wrap'])
Z([[2,'!='],[[7],[3,'type']],[1,'0']])
Z([3,'checkboxChange'])
Z([3,'weui-cell__hd weui-check__hd_in-checkbox'])
Z([[2,'!'],[[7],[3,'checked']]])
Z([[7],[3,'checked']])
Z(z[1])
Z([[2,'=='],[[7],[3,'type']],[1,'0']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_25=true;
var x=['./MyMatch/pages/agreement/agreement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_25_1()
var bMJ=_n('view')
_rz(z,bMJ,'class',0,e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,1,e,s,gg)){oNJ.wxVkey=1
var fQJ=_n('checkbox-group')
_rz(z,fQJ,'bindchange',2,e,s,gg)
var cRJ=_n('view')
_rz(z,cRJ,'class',3,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,4,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_v()
_(cRJ,oTJ)
if(_oz(z,5,e,s,gg)){oTJ.wxVkey=1
}
hSJ.wxXCkey=1
oTJ.wxXCkey=1
_(fQJ,cRJ)
_(oNJ,fQJ)
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,6,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(bMJ,oPJ)
if(_oz(z,7,e,s,gg)){oPJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
_(r,bMJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/agreement/agreement.wxml'] = [$gwx6_XC_25, './MyMatch/pages/agreement/agreement.wxml'];else __wxAppCode__['MyMatch/pages/agreement/agreement.wxml'] = $gwx6_XC_25( './MyMatch/pages/agreement/agreement.wxml' );
	;__wxRoute = "MyMatch/pages/agreement/agreement";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/agreement/agreement.js";define("MyMatch/pages/agreement/agreement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util");Page({data:{agreementText:"",msg:"已阅读，并同意协议内容",value:0,partnerId:"",checked:!1},checkboxChange:function(e){var t=this.data.checked,a=e.detail.value,n=this.data.value;console.log(a),t=!t,this.setData({value:n,checked:t})},next:function(e){this.data.checked?wx.navigateTo({url:"/MyMatch/pages/customerMemberInfo/customerMemberInfo?type=register&partnerId="+this.data.partnerId+"&clubName="+this.data.clubName}):wx.showModal({title:"提示",content:"请勾选同意协议内容",showCancel:!1,success:function(e){e.confirm||e.cancel}})},close:function(e){wx.navigateBack({})},onLoad:function(a){var n=this,o=a.partnerId,c=a.clubName;t.requestGet(e.globalData.url+"xqwl-competition/api/tourpartnerinfo/getTourPartnerById",{id:o},(function(e){console.log(e);var t=e.data.data;n.setData({partnerId:o,clubName:c,agreementText:t.memberAgreement})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/agreement/agreement.js'});require("MyMatch/pages/agreement/agreement.js");