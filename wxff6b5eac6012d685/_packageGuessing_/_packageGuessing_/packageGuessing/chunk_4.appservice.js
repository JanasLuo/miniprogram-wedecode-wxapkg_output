$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'lstData']])
Z([3,'viewDetail'])
Z([3,'student'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'voteItemId']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'voteCount']],[1,0]])
Z([[2,'<='],[[6],[[7],[3,'item']],[3,'rank']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./packageGuessing/pages/voteRank/voteRank.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var xWB=_v()
_(r,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'view',['bindtap',1,'class',1,'data-id',2,'data-vote-item-id',3],[],cZB,fYB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,5,cZB,fYB,gg)){o4B.wxVkey=1
var l5B=_v()
_(o4B,l5B)
if(_oz(z,6,cZB,fYB,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
}
o4B.wxXCkey=1
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=2
_2z(z,0,oXB,e,s,gg,xWB,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/voteRank/voteRank.wxml'] = [$gwx13_XC_4, './packageGuessing/pages/voteRank/voteRank.wxml'];else __wxAppCode__['packageGuessing/pages/voteRank/voteRank.wxml'] = $gwx13_XC_4( './packageGuessing/pages/voteRank/voteRank.wxml' );
	;__wxRoute = "packageGuessing/pages/voteRank/voteRank";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/voteRank/voteRank.js";define("packageGuessing/pages/voteRank/voteRank.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{current:1,voteItemId:null,hasMoreData:!0,lstData:[],keywords:"",person:[{name:"",school:"",image:"",rank:"",number:""}]},viewDetail:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.voteItemId;wx.navigateTo({url:"../votePage/votePage?id="+a+"&voteItemId="+e})},onLoad:function(e){var o=e.id,r=this;r.setData({voteItemId:o});var n={id:o};a.requestGet(t.globalData.url+"tp-base/api/voteitemconfig/detail",n,(function(t){console.log("res",t.data.data),r.setData({voteItemConfig:t.data.data})}))},onReady:function(){},onShow:function(){this.setData({current:1,lstData:[]}),console.log("onshow current",this.data.current),this.getList(),console.log("onshow current end",this.data.current)},onHide:function(){},onUnload:function(){},getSearch:function(t){this.setData({current:1,keywords:t.detail.value,lstData:[]}),console.log("current=",this.data.current),console.log("keywords=",t.detail.value),console.log("this.data.keywords=",this.data.keywords),this.getList()},getList:function(){var e=this;console.log("getList that.data.current = "+e.data.current);var o={current:e.data.current,voteItemId:e.data.voteItemId,title:e.data.keywords?e.data.keywords:""};a.requestGet(t.globalData.url+"tp-base/api/votecandidatedata/list",o,(function(t){!function(t,a,e){var o=t.data.lstData,r=1,n=!0;1==t.data.current&&(console.log("pageUtil that.data.current == 1"),o=[]);var s=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(n=!1,r=e.data.data.current):e.data.data.current<e.data.data.pages&&(n=!0,r=e.data.data.current+1)),o=o.concat(s),t.data.hasMoreData=n,t.setData({current:r,lstData:o})}(e,t.data.data.records,t)}))},onReachBottom:function(){this.data.hasMoreData?this.getList():this.setData({hasMoreData:this.data.hasMoreData})},onPullDownRefresh:function(){this.setData({current:1,lstData:[]}),this.getList(),wx.stopPullDownRefresh()},onShareAppMessage:function(){return{title:a.replaceSpecialChar(this.data.voteItemConfig.title),path:"/packageGuessing/pages/voteRank/voteRank?id="+this.data.voteItemId}},onShareTimeline:function(){return{title:a.replaceSpecialChar(this.data.voteItemConfig.name),query:"id="+this.data.voteItemId}}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/voteRank/voteRank.js'});require("packageGuessing/pages/voteRank/voteRank.js");