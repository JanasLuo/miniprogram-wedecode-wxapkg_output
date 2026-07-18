$gwx_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_55 || [];
function gz$gwx_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'clubList']])
Z([3,'index'])
Z([3,'clunHome'])
Z([3,'club'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'status-img'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'publicFlag']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'publicFlag']],[1,1]])
Z([[7],[3,'noData']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_55=true;
var x=['./pages/search1/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_55_1()
var xK9=_n('view')
_rz(z,xK9,'class',0,e,s,gg)
var fM9=_v()
_(xK9,fM9)
var cN9=function(oP9,hO9,cQ9,gg){
var lS9=_mz(z,'view',['bindtap',3,'class',1,'id',2],[],oP9,hO9,gg)
var aT9=_n('span')
_rz(z,aT9,'class',6,oP9,hO9,gg)
var tU9=_v()
_(aT9,tU9)
if(_oz(z,7,oP9,hO9,gg)){tU9.wxVkey=1
}
var eV9=_v()
_(aT9,eV9)
if(_oz(z,8,oP9,hO9,gg)){eV9.wxVkey=1
}
tU9.wxXCkey=1
eV9.wxXCkey=1
_(lS9,aT9)
_(cQ9,lS9)
return cQ9
}
fM9.wxXCkey=2
_2z(z,1,cN9,e,s,gg,fM9,'item','index','index')
var oL9=_v()
_(xK9,oL9)
if(_oz(z,9,e,s,gg)){oL9.wxVkey=1
}
oL9.wxXCkey=1
_(r,xK9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search1/search.wxml'] = [$gwx_XC_55, './pages/search1/search.wxml'];else __wxAppCode__['pages/search1/search.wxml'] = $gwx_XC_55( './pages/search1/search.wxml' );
	;__wxRoute = "pages/search1/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search1/search.js";define("pages/search1/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=require("../../utils/util");Page({data:{noData:!1,inputShowed:!0,inputValue:"",type:"",matchId:"",status:"",province:"",competitionType:[],phValue:"搜索",my:"",px:"timeOrder",times:"desc",current:1,hasData:!0},TimeID:-1,serchs:function(a){var t=this;t.setData({inputValue:a.detail.value,clubList:[]}),clearTimeout(this.TimeID),this.TimeID=setTimeout((function(){console.log("11111"),t.serch()}),500)},serch:function(e){var i=this,n=wx.getStorageSync("openId");i.setData({openId:n}),""!=i.data.inputValue&&("MY"===this.data.my?t.requestGet(a.globalData.url+"tp-base/api/profile/myClubInfo",{openId:i.data.openId,name:i.data.inputValue},(function(a){""!=a.data.data?i.setData({noData:!1}):i.setData({noData:!0}),i.setData({clubList:a.data.data})})):t.requestGet(a.globalData.url+"xqwl-club/api/info/page",{name:i.data.inputValue,timeOrder:"asc"},(function(a){""!=a.data.data.records?i.setData({noData:!1}):i.setData({noData:!0}),i.setData({clubList:a.data.data.records})})))},clunHome:function(a){var t=a.currentTarget.id;wx.navigateTo({url:"/pages/ClubHomepage/ClubHomepage?id="+t})},paixu:function(e){var i,n=this;i={timeOrder:"asc",name:n.data.inputValue,current:e},t.requestGet(a.globalData.url+"xqwl-club/api/info/page",i,(function(a){var t=n.data.clubList;"1"==e?t=a.data.data.records:e>1&&"[]"!=JSON.stringify(a.data.data.records)?(t=t.concat(a.data.data.records),n.setData({hasData:!0})):e>1&&"[]"===JSON.stringify(a.data.data.records)?n.setData({hasData:!1,current:parseInt(a.data.data.current)-1}):t=a.data.data.records,n.setData({clubList:t})}))},onLoad:function(a){"MY"===a.my&&this.setData({my:"MY"})},onShow:function(){},onReachBottom:function(){if(this.data.hasData){var a=parseInt(this.data.current)+1;this.setData({current:a}),this.paixu(a)}}});
},{isPage:true,isComponent:true,currentFile:'pages/search1/search.js'});require("pages/search1/search.js");