$gwx_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_17 || [];
function gz$gwx_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'currentList']])
Z([3,'xiaoxi'])
Z([3,'xiaoxis'])
Z([[7],[3,'item']])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'currentList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_17=true;
var x=['./pages/My/Myxioaxi/Myxiaoxi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_17_1()
var aVE=_n('view')
_rz(z,aVE,'class',0,e,s,gg)
var eXE=_v()
_(aVE,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],x1E,oZE,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,5,x1E,oZE,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
_(o2E,c4E)
return o2E
}
eXE.wxXCkey=2
_2z(z,1,bYE,e,s,gg,eXE,'item','index','')
var tWE=_v()
_(aVE,tWE)
if(_oz(z,6,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
_(r,aVE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/My/Myxioaxi/Myxiaoxi.wxml'] = [$gwx_XC_17, './pages/My/Myxioaxi/Myxiaoxi.wxml'];else __wxAppCode__['pages/My/Myxioaxi/Myxiaoxi.wxml'] = $gwx_XC_17( './pages/My/Myxioaxi/Myxiaoxi.wxml' );
	;__wxRoute = "pages/My/Myxioaxi/Myxiaoxi";__wxRouteBegin = true;__wxAppCurrentFile__="pages/My/Myxioaxi/Myxiaoxi.js";define("pages/My/Myxioaxi/Myxiaoxi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{hasMoreData:!1,currentList:[],current:1,curTabId:0,openId:"",personalNoticeList:"",systemNoticeList:[],isShowNewOnly:!0},onLoad:function(t){},xiaoxi:function(e){var i=e.currentTarget.dataset.item;"TOUR"!==i.linkType?(a.post(t.globalData.url+"tp-base/api/profile/updateNotice",{id:i.id},(function(t){})),a.gotoLink(i.linkUrl,i.linkType,i.title,"")):wx.navigateTo({url:"/pages/xiaoxi/xiaoxi?item="+JSON.stringify(i)})},onShow:function(){this.getMessageList()},switchChange:function(){var t=this.data.isShowNewOnly;t=!t,this.setData({isShowNewOnly:t}),this.setData({hasMoreData:!1,current:1,currentList:[]}),this.getMessageList()},getMessageList:function(){var e=this,i=wx.getStorageSync("openId");this.setData({openId:i});var s={openId:this.data.openId,isShowNewOnly:this.data.isShowNewOnly?"Y":"N"},n=this.data.curTabId;0==n||(1==n?s.messageType="TOUR":2==n?s.messageType="CLUB":3==n&&(s.type="SYSTEM")),s.size=10,s.current=this.data.current,a.requestGet(t.globalData.url+"tp-base/api/profile/getnoticeByTypePage",s,(function(t){!function(t,a,e){var i=t.data.currentList,s=1,n=!0;1===t.data.current&&(i=[]);var r=a;if("{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(n=!1,s=e.data.data.current):e.data.data.current<e.data.data.pages&&(n=!0,s=e.data.data.current+1)),"[]"!=JSON.stringify(r))for(var o=0;o<r.length;o++)for(var c=0;c<i.length;c++)if(r[o].id===i[c].id){i.splice(c,1);break}i=i.concat(r),t.data.hasMoreData=n,t.setData({hasMoreData:n,current:s,currentList:i})}(e,t.data.data.records,t)}))},deleteDialog:function(e){var i=this;wx.showModal({content:"确认删除消息？",success:function(s){s.confirm&&a.post(t.globalData.url+"tp-base/api/profile/deleteNotice",{id:e.currentTarget.dataset.id},(function(t){i.getMessageList()}))}})},memberHelp:function(){a.gotoLink("https://www.tennisplus.com.cn/#/integrate/site/help01/144","WEB","会员介绍",175)},switch:function(t){var a=t.currentTarget.dataset.type;this.setData({curTabId:a}),this.setData({hasMoreData:!1,current:1,currentList:[]}),this.getMessageList()},onPullDownRefresh:function(){console.log("下拉。。。"),this.getMessageList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData&&this.getMessageList()}});
},{isPage:true,isComponent:true,currentFile:'pages/My/Myxioaxi/Myxiaoxi.js'});require("pages/My/Myxioaxi/Myxiaoxi.js");