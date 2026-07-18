$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formReset'])
Z([3,'formSubmit'])
Z([3,'true'])
Z([3,'content-box'])
Z([3,'attention-content-right-info-num'])
Z([3,'my-icon'])
Z([3,'#585858'])
Z([3,'32'])
Z([3,'praise'])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'browse'])
Z([[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'button-box'])
Z([[2,'=='],[[6],[[7],[3,'cmsarticlevo']],[3,'isPraise']],[1,0]])
Z(z[8])
Z([3,'button-praise'])
Z(z[5])
Z(z[6])
Z([3,'36'])
Z([3,'praise_fill'])
Z([[2,'=='],[[6],[[7],[3,'cmsarticlevo']],[3,'isPraise']],[1,1]])
Z(z[8])
Z([3,'button-praise-already'])
Z(z[5])
Z(z[6])
Z(z[21])
Z(z[22])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./choiceness/pages/attention-content/attention-content.wxml','../../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=_mz(z,'form',['bindreset',0,'bindsubmit',1,'reportSubmit',1],[],e,s,gg)
var xC=e_[x[0]].i
_ai(xC,x[1],e_,x[0],3,4)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_mz(z,'i-icon',['class',5,'color',1,'size',2,'type',3],[],e,s,gg)
_(fE,cF)
var hG=_mz(z,'i-icon',['class',9,'color',1,'size',2,'type',3],[],e,s,gg)
_(fE,hG)
_(oD,fE)
var oH=_v()
_(oD,oH)
var cI=_oz(z,14,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],22,18)
_(oB,oD)
var aL=_n('view')
_rz(z,aL,'class',15,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
var bO=_mz(z,'button',['catchtap',17,'class',1],[],e,s,gg)
var oP=_mz(z,'i-icon',['class',19,'color',1,'size',2,'type',3],[],e,s,gg)
_(bO,oP)
_(tM,bO)
}
var eN=_v()
_(aL,eN)
if(_oz(z,23,e,s,gg)){eN.wxVkey=1
var xQ=_mz(z,'button',['catchtap',24,'class',1],[],e,s,gg)
var oR=_mz(z,'i-icon',['class',26,'color',1,'size',2,'type',3],[],e,s,gg)
_(xQ,oR)
_(eN,xQ)
}
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
_(oB,aL)
xC.pop()
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['choiceness/pages/attention-content/attention-content.wxml'] = [$gwx1_XC_0, './choiceness/pages/attention-content/attention-content.wxml'];else __wxAppCode__['choiceness/pages/attention-content/attention-content.wxml'] = $gwx1_XC_0( './choiceness/pages/attention-content/attention-content.wxml' );
	;__wxRoute = "choiceness/pages/attention-content/attention-content";__wxRouteBegin = true;__wxAppCurrentFile__="choiceness/pages/attention-content/attention-content.js";define("choiceness/pages/attention-content/attention-content.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/util.js"),a=require("../../../utils/https.js"),t=require("../../../wxParse/wxParse.js"),s=getApp();Page({data:{cmsarticlevo:{}},onLoad:function(e){var a=s.globalData.viewHeight,t=s.globalData.viewHeightNum;this.setData({viewHeight:a,viewHeightNum:t-112+"rpx"}),this.getInfo(e.id)},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},praise:function(){var t=this,s=wx.getStorageSync("myLocationInfo");a.requestPost({url:e.pageInfo.BSurl+e.apiInfo.cmsPraiseSave,params:{id:this.data.cmsarticlevo.id,accessToken:s.accessToken},message:"获取信息",hideModal:!1,success:function(e){t.data.cmsarticlevo.praisenumber=parseInt(e.praiseNumber),t.data.cmsarticlevo.isPraise=parseInt(e.praiseState),t.setData({cmsarticlevo:t.data.cmsarticlevo})},fail:function(e){}})},getInfo:function(s){var i=this,o=wx.getStorageSync("myLocationInfo");o.accessToken?a.requestPost({url:e.pageInfo.BSurl+e.apiInfo.cmsArticleView,params:{id:s,accessToken:o.accessToken},message:"获取信息",hideModal:!0,success:function(e){i.setData({cmsarticlevo:e.cmsarticlevo});var a=e.cmsarticlevo.content;t.wxParse("article","html",a,i,5)},fail:function(e){}}):a.requestPost({url:e.pageInfo.BSurl+e.apiInfo.cmsArticleView,params:{id:s},message:"获取信息",hideModal:!0,success:function(e){i.setData({cmsarticlevo:e.cmsarticlevo});var a=e.cmsarticlevo.content;t.wxParse("article","html",a,i,5)},fail:function(e){}})}});
},{isPage:true,isComponent:true,currentFile:'choiceness/pages/attention-content/attention-content.js'});require("choiceness/pages/attention-content/attention-content.js");