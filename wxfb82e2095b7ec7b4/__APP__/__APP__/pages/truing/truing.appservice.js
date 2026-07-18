$gwx_XC_110=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_110 || [];
function gz$gwx_XC_110_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_110_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_110_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_110_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'noPlay']])
Z([[7],[3,'myTrain']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'noPlay']]]])
Z([1,false])
Z([3,'end'])
Z([[2,'&&'],[[7],[3,'loading']],[[2,'!'],[[7],[3,'noPlay']]]])
Z([[2,'=='],[[7],[3,'saleChannel']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_110_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_110_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_110=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_110=true;
var x=['./pages/truing/truing.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_110_1()
var h32=_n('view')
var o42=_v()
_(h32,o42)
if(_oz(z,0,e,s,gg)){o42.wxVkey=1
}
var l72=_v()
_(h32,l72)
var a82=function(e02,t92,bA3,gg){
var xC3=_n('like-study')
_rz(z,xC3,'item',3,e02,t92,gg)
_(bA3,xC3)
return bA3
}
l72.wxXCkey=4
_2z(z,1,a82,e,s,gg,l72,'item','index','index')
var c52=_v()
_(h32,c52)
if(_oz(z,4,e,s,gg)){c52.wxVkey=1
var oD3=_mz(z,'i-load-more',['loading',5,'tip',1],[],e,s,gg)
_(c52,oD3)
}
var o62=_v()
_(h32,o62)
if(_oz(z,7,e,s,gg)){o62.wxVkey=1
var fE3=_n('i-load-more')
_(o62,fE3)
}
o42.wxXCkey=1
c52.wxXCkey=1
c52.wxXCkey=3
o62.wxXCkey=1
o62.wxXCkey=3
_(r,h32)
var c22=_v()
_(r,c22)
if(_oz(z,8,e,s,gg)){c22.wxVkey=1
}
c22.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_110";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_110();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/truing/truing.wxml'] = [$gwx_XC_110, './pages/truing/truing.wxml'];else __wxAppCode__['pages/truing/truing.wxml'] = $gwx_XC_110( './pages/truing/truing.wxml' );
	;__wxRoute = "pages/truing/truing";__wxRouteBegin = true;__wxAppCurrentFile__="pages/truing/truing.js";define("pages/truing/truing.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../utils/util.js"),e=require("../../utils/https.js");getApp();Page({data:{saleChannel:"",myTrain:[],begin:1,total:0,totalPage:1,noPlay:!1,loading:!0,greater:""},onLoad:function(a){a.saleChannel&&this.setData({saleChannel:a.saleChannel}),a.greater&&(this.setData({greater:a.greater}),"joinScore"==a.greater&&wx.setNavigationBarTitle({title:"加速成长"})),this.getListTrain()},onShow:function(){},onPullDownRefresh:function(){this.setData({myTrain:[],begin:1,total:0,totalPage:1,noPlay:!1,loading:!0}),this.getListTrain()},onReachBottom:function(){this.data.totalPage>this.data.begin&&(this.setData({begin:this.data.begin+1}),this.getListTrain())},onShareAppMessage:function(a){return 4==this.data.saleChannel?{title:"这里是网球人的补给站",imageUrl:"http://qiniu.wangqiuban.cn/FvMOdSD8sayJU7mzh2t00AVKAjSR",path:"/pages/truing/truing?saleChannel=4"}:{title:"这里是网球人的教学资源中心",imageUrl:"http://qiniu.wangqiuban.cn/FipfgSUrY6UQax1VVUQmpTt-t-6y",path:"/pages/truing/truing"}},getListTrain:function(){var n=this,i={"query.begin":this.data.begin,"query.greater":this.data.greater,"query.isShare":0};if(4==this.data.saleChannel){var s=wx.getStorageSync("myLocationInfo");i["query.saleChannel"]=4,i.accessToken=s.accessToken,wx.setNavigationBarTitle({title:"兑换教案"})}else i["query.saleChannelNot"]=4;e.requestPost({url:t.pageInfo.RenUrl+t.apiInfo.cityTennisActivitySearch,enableVisitor:!0,params:i,message:"获取列表",hideModal:!0,success:function(t){1==n.data.begin&&n.setData({myTrain:[]}),0==t.data.total?n.setData({noPlay:!0}):n.setData({noPlay:!1});var e=[].concat(a(n.data.myTrain),a(t.data.rows));n.setData({myTrain:e,total:t.data.total,totalPage:t.data.totalPage}),n.data.begin>=t.data.totalPage?n.setData({loading:!1}):n.setData({loading:!0}),wx.stopPullDownRefresh()},fail:function(a){}})},consult:function(){wx.makePhoneCall({phoneNumber:"18912380040"})},trainerGojoin:function(){wx.navigateTo({url:"/choiceness/pages/train-item/train-item?id=c08bd2f16f2b4adda8c1169b7ef7c393"})},goActivity:function(){wx.navigateTo({url:"/pages/youngstudy/youngstudy"})}});
},{isPage:true,isComponent:true,currentFile:'pages/truing/truing.js'});require("pages/truing/truing.js");