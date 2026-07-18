$gwx3_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
function gz$gwx3_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-buyer-recommend-square'])
Z([3,'#FFFFFF'])
Z([3,'onBack'])
Z([1,true])
Z(z[3])
Z([3,'buyer-recommend-square'])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isError']]])
Z([3,'container'])
Z(z[3])
Z([3,'widthFix'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01zmuQyV1Tt70mI1ZvS_!!6000000002439-2-tps-1125-348.png'])
Z([3,'750'])
Z([3,'item-list-container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'itemList']])
Z([3,'itemId'])
Z([[7],[3,'groupId']])
Z([[7],[3,'item']])
Z([3,'loadMoreAppearHandler'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'!'],[[7],[3,'isError']]]])
Z([3,'onMainButtonTap'])
Z([3,'main-button-container'])
Z([3,'onMainButtonAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_8=true;
var x=['./sub-package-market/pages/buyer-recommend-square/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_8_1()
var fOE=_n('view')
_rz(z,fOE,'class',0,e,s,gg)
var oRE=_mz(z,'navbar',['backgroundColor',1,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
_(fOE,oRE)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,6,e,s,gg)){cPE.wxVkey=1
var cSE=_n('loading')
_(cPE,cSE)
}
else if(_oz(z,7,e,s,gg)){cPE.wxVkey=2
}
else{cPE.wxVkey=3
var oTE=_mz(z,'scroll-view',['class',8,'scrollY',1],[],e,s,gg)
var lUE=_mz(z,'fish-image',['mode',10,'src',1,'width',2],[],e,s,gg)
_(oTE,lUE)
var aVE=_n('view')
_rz(z,aVE,'class',13,e,s,gg)
var tWE=_v()
_(aVE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_mz(z,'item',['groupId',18,'item',1],[],oZE,bYE,gg)
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=4
_2z(z,16,eXE,e,s,gg,tWE,'item','index','itemId')
var c4E=_n('appear')
_rz(z,c4E,'bind:appear',20,e,s,gg)
_(aVE,c4E)
_(oTE,aVE)
_(cPE,oTE)
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,21,e,s,gg)){hQE.wxVkey=1
var h5E=_mz(z,'view',['catch:tap',22,'class',1],[],e,s,gg)
var o6E=_n('appear')
_rz(z,o6E,'bind:appear',24,e,s,gg)
_(h5E,o6E)
_(hQE,h5E)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
cPE.wxXCkey=3
hQE.wxXCkey=1
hQE.wxXCkey=3
_(r,fOE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-recommend-square/index.wxml'] = [$gwx3_XC_8, './sub-package-market/pages/buyer-recommend-square/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-recommend-square/index.wxml'] = $gwx3_XC_8( './sub-package-market/pages/buyer-recommend-square/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-recommend-square/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-recommend-square/index.js";define("sub-package-market/pages/buyer-recommend-square/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[3282],{fZwb:function(t,a,e){var i=e("BDsD"),n=e("3+UJ");Page({chatId:"",level4CateId:"",openId:"",unionId:"",tabList:[],data:{groupCodeName:"",itemList:[],pageNumber:1,pageSize:10,totalCount:0,isMoreLoading:!0,isError:!1,isLoading:!0,cateStr:"",tabList:[]},onLoad:function(t){var a=this,e=t.chatId,i=t.level4CateId,o=t.tabList;this.tabList=JSON.parse(decodeURIComponent(o)),this.chatId=e||"",this.level4CateId=i||this.tabList[0].cateId,this.setData({tabList:this.tabList,cateStr:this.tabList.map((function(t){return t.name})).join("、")}),n.EA.$getWxOpenIdInfo().then((function(t){a.openId=t.openId||"",a.unionId=t.unionId||"",a.getFeedsData()}))},getFeedsData:function(){var t=this;(0,n.Up)({api:"mtop.taobao.idle.wx.want.buy.reco.feeds",v:"1.0",data:{chatId:this.chatId,openId:this.openId,unionId:this.unionId,level4CateId:this.level4CateId,pageNo:this.data.pageNumber,pageSize:this.data.pageSize}}).then((function(a){t.setData({groupCodeName:a.data.groupCodeName||"闲置群宝贝",itemList:(0,i.ev)((0,i.ev)([],t.data.itemList,!0),a.data.data,!0),totalCount:a.data.totalCount,isLoading:!1})})).catch((function(a){t.setData({isLoading:!1,isError:!0,isMoreLoading:!1})}))},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},onMainButtonTap:function(){(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.guide_clk"),(0,n.WO)("/sub-package-market/pages/buyer-publisher/index?chatId="+this.chatId)},loadMoreAppearHandler:function(){var t=this;this.data.pageNumber*this.data.pageSize>=this.data.totalCount?this.setData({isMoreLoading:!1}):this.setData({pageNumber:this.data.pageNumber+1},(function(){t.getFeedsData()}))},onMainButtonAppear:function(){(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.guide_exp")}})}},function(t){t.O(0,[9986,2993],(function(){return"fZwb",t(t.s="fZwb")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/buyer-recommend-square/index.js'});require("sub-package-market/pages/buyer-recommend-square/index.js");