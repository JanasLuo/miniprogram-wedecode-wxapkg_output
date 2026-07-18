$gwx6_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_22 || [];
function gz$gwx6_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'indexs'])
Z([[7],[3,'club']])
Z([[6],[[7],[3,'item']],[3,'playerName']])
Z(z[1])
Z([[7],[3,'tour']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_22=true;
var x=['./MyMatch/pages/RankingList/RankingList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_22_1()
var xII=_n('view')
_rz(z,xII,'class',0,e,s,gg)
var oJI=_v()
_(xII,oJI)
var fKI=function(hMI,cLI,oNI,gg){
var oPI=_v()
_(oNI,oPI)
if(_oz(z,3,hMI,cLI,gg)){oPI.wxVkey=1
}
oPI.wxXCkey=1
return oNI
}
oJI.wxXCkey=2
_2z(z,2,fKI,e,s,gg,oJI,'item','indexs','')
var lQI=_v()
_(xII,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_v()
_(bUI,xWI)
if(_oz(z,6,eTI,tSI,gg)){xWI.wxVkey=1
}
xWI.wxXCkey=1
return bUI
}
lQI.wxXCkey=2
_2z(z,5,aRI,e,s,gg,lQI,'item','indexs','')
_(r,xII)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/RankingList/RankingList.wxml'] = [$gwx6_XC_22, './MyMatch/pages/RankingList/RankingList.wxml'];else __wxAppCode__['MyMatch/pages/RankingList/RankingList.wxml'] = $gwx6_XC_22( './MyMatch/pages/RankingList/RankingList.wxml' );
	;__wxRoute = "MyMatch/pages/RankingList/RankingList";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/RankingList/RankingList.js";define("MyMatch/pages/RankingList/RankingList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),e=require("../../../utils/util");Page({data:{startData:"",endData:"",clubId:"",openId:"",index:"1",List:[],type:"单打",club:"",tour:"",status:"1",field:"2"},sort:function(t){var a=t.currentTarget.dataset.status,e=t.currentTarget.dataset.field;1==a?this.setData({status:2}):2==a&&this.setData({status:1}),this.setData({field:e}),this.getClublist(this.data.type,this.data.startData,this.data.endData,this.data.status,this.data.field)},bindPickerStartData:function(t){this.setData({startData:t.detail.value}),this.getClublist(this.data.type,this.data.startData,this.data.endData,this.data.status,this.data.field)},bindPickerEndData:function(t){this.setData({endData:t.detail.value}),this.getClublist(this.data.type,this.data.startData,this.data.endData,this.data.status,this.data.field)},getClublist:function(s,i,d,n,u){wx.showLoading({title:"加载中..."});var l=this;i&&(i={kaishi:i}),d&&(d={jieshu:d}),s&&(s={type:s}),n&&(n={status:n}),u&&(u={field:u}),e.posts(a.globalData.url+"xqwl-club/api/info/clublist",t(t(t(t(t({openId:l.data.openId,clubId:l.data.clubId},i),d),s),n),u),(function(t){wx.hideLoading(),200===t.data.code?l.setData({club:t.data.data.club,tour:t.data.data.tour}):wx.showToast({title:t.msg,icon:"none",duration:2e3})}))},active:function(t){var a=t.currentTarget.dataset.index,e=t.currentTarget.dataset.type;this.setData({index:a,type:e}),this.getClublist(e,this.data.startData,this.data.endData,this.data.status,this.data.field)},onLoad:function(t){var a=t.clubId,e=wx.getStorageSync("openId");this.setData({clubId:a,openId:e}),function(t){var a=new Date,e=a.getFullYear(),s=a.getMonth()+1,i=a.getDate(),d=e+"-"+(s=s<10?"0"+s.toString():s)+"-"+i;a.setMonth(a.getMonth()-1);e=a.getFullYear(),s=a.getMonth()+1,i=a.getDate();var n=e+"-"+(s=s<10?"0"+s.toString():s)+"-"+i;t.setData({startData:n,endData:d})}(this),this.getClublist("单打",this.data.startData,this.data.endData,this.data.status,this.data.field)},onShow:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/RankingList/RankingList.js'});require("MyMatch/pages/RankingList/RankingList.js");