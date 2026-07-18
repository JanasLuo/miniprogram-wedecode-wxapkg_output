$gwx1_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_18 || [];
function gz$gwx1_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'onListItemClick'])
Z([3,'list-row'])
Z(z[1])
Z([[7],[3,'item']])
Z([3,'ordered'])
Z([3,'list-content'])
Z([[7],[3,'showIndex']])
Z([3,'list-info-wrap'])
Z([[7],[3,'keyWord']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'list-person'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'listType']],[1,'Song']],[[2,'==='],[[6],[[7],[3,'item']],[3,'vip']],[1,1]]])
Z([3,'list-singer'])
Z([[2,'==='],[[7],[3,'listType']],[1,'Song']])
Z(z[10])
Z([[12],[[6],[[7],[3,'tools']],[3,'getAllSingerName']],[[5],[[5],[[6],[[7],[3,'item']],[3,'name']]],[[6],[[7],[3,'item']],[3,'otherSingerList']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'checkIsAdded']],[[5],[[5],[[7],[3,'item']]],[[7],[3,'orderedSongIdList']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_18=true;
var x=['./modules/aiquting/components/songlist/songlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_18_1()
var l3D=_v()
_(r,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_mz(z,'view',['catchtap',2,'class',1,'data-id',2,'data-item',3,'hoverClass',4],[],e6D,t5D,gg)
var o0D=_n('view')
_rz(z,o0D,'class',7,e6D,t5D,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,8,e6D,t5D,gg)){fAE.wxVkey=1
}
var hCE=_n('view')
_rz(z,hCE,'class',9,e6D,t5D,gg)
var oDE=_mz(z,'highlight',['key',10,'text',1],[],e6D,t5D,gg)
_(hCE,oDE)
var cEE=_n('view')
_rz(z,cEE,'class',12,e6D,t5D,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,13,e6D,t5D,gg)){oFE.wxVkey=1
}
var lGE=_n('view')
_rz(z,lGE,'class',14,e6D,t5D,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,15,e6D,t5D,gg)){aHE.wxVkey=1
var tIE=_mz(z,'highlight',['key',16,'text',1],[],e6D,t5D,gg)
_(aHE,tIE)
}
else{aHE.wxVkey=2
}
aHE.wxXCkey=1
aHE.wxXCkey=3
_(cEE,lGE)
oFE.wxXCkey=1
_(hCE,cEE)
_(o0D,hCE)
var cBE=_v()
_(o0D,cBE)
if(_oz(z,18,e6D,t5D,gg)){cBE.wxVkey=1
}
fAE.wxXCkey=1
cBE.wxXCkey=1
_(x9D,o0D)
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=4
_2z(z,0,a4D,e,s,gg,l3D,'item','index','{{item.id}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/songlist/songlist.wxml'] = [$gwx1_XC_18, './modules/aiquting/components/songlist/songlist.wxml'];else __wxAppCode__['modules/aiquting/components/songlist/songlist.wxml'] = $gwx1_XC_18( './modules/aiquting/components/songlist/songlist.wxml' );
	;__wxRoute = "modules/aiquting/components/songlist/songlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/songlist/songlist.js";define("modules/aiquting/components/songlist/songlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=s(require("../../logic/Controller")),d=s(require("../../utils/eventBus")),a=require("../../utils/util");function s(e){return e&&e.__esModule?e:{default:e}}var i=0;Component({properties:{songs:{type:Array},keyWord:{type:String},listType:{type:String},showIndex:{type:Boolean,value:!1},orderedSongIdList:{type:Array}},data:{songid:"",showAdd:!1,addSong:[],addedIdList:[],orderedSongIdList:[]},ready:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=e.properties.orderedSongIdList,e.setData({orderedSongIdList:n});case 2:case"end":return t.stop()}}),t)})))()},methods:{onListItemClick:(0,a.throttle)((function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r,o=this.properties.listType;"Song"===o?this._addSongoforderedList(e):wx.navigateTo({url:"/modules/aiquting/pages/ordersongdetail/ordersongdetail?listType=".concat(o,"&id=").concat(n)})})),_addSongoforderedList:function(e){var t=this;return n(r.default.mark((function n(){var a,s,i,u,c,g,l,p,f;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.currentTarget,i=(s=void 0===a?{}:a).dataset,u=(void 0===i?{}:i).id,c=void 0===u?"":u,console.log("_addSongoforderedList",s),g=wx.getStorageSync("ordersong.userInfo")||{},l=g.nickName,p=g.avatarUrl,r.prev=6,r.next=9,o.default.addSongOfOrderedList({songId:c,userPic:p,nickName:l});case 9:return(f=t.data.orderedSongIdList).push(s.dataset.item.songId),t.setData({orderedSongIdList:f}),t.triggerEvent("OrderedCountChange",t.data.orderedSongIdList.length),d.default.updateOrderedCount(f.length),wx.showToast({icon:"none",title:"添加成功",duration:1500}),r.next=17,t.addSongAnimation();case 17:r.next=23;break;case 19:r.prev=19,r.t0=r.catch(6),16001===r.t0.errCode?r.t0.errMsg="点歌数量超过上限":16002===r.t0.errCode?r.t0.errMsg="当前内容已在列表中，请勿重复添加":r.t0.errMsg="操作失败",wx.showToast({icon:"none",title:"".concat(r.t0.errMsg),duration:1500});case 23:case"end":return r.stop()}}),n,null,[[6,19]])})))()},getOrderedSongList:function(){var e=this;return n(r.default.mark((function t(){var n,d,a,s,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),t.next=3,o.default.getOrderedSongList();case 3:n=t.sent,d=n.orderedSongListVersion,a=n.carOrderedSongListVersion,s=n.songs,i=void 0===s?[]:s,e.curOrderedSongListVersion=d,e.setData({songList:i,isEmpty:!i.length,isNeedSync:d!==a}),wx.setStorageSync("ordersong.orderedSongs",i);case 11:case"end":return t.stop()}}),t)})))()},toTop:function(e){var d=this;return n(r.default.mark((function n(){var a,s,i,u,c,g,l,p,f,v,S,h,m,w,L;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.currentTarget,s=(void 0===a?{}:a).dataset,u=(i=void 0===s?{}:s).songid,c=void 0===u?"":u,g=i.subid,l={songId:c,songSubId:void 0===g?"":g},p=d.data.songs,f=void 0===p?[]:p,r.prev=5,r.next=8,o.default.topthesongoforderedlist(l);case 8:v=r.sent,S=v.songId,h=void 0===S?"":S,m=v.songSubId,w=void 0===m?"":m,L=f.map((function(e){var r=t({},e);return e.id===h&&(r.subId=w,r.ordered=!0),r})),d.triggerEvent("uploadList",{songId:c,songList:L}),wx.showToast({title:"置顶成功",duration:1500}),r.next=24;break;case 18:r.prev=18,r.t0=r.catch(5),13003===r.t0.errCode&&(r.t0.errMsg="已点歌曲列表数量超出范围"),""===r.t0.errMsg&&(r.t0.errMsg="置顶失败"),wx.showToast({icon:"none",title:"".concat(r.t0.errMsg),duration:1500});case 24:case"end":return r.stop()}}),n,null,[[5,18]])})))()},addSongAnimation:function(){var t=this;return n(r.default.mark((function n(){var o,d,a;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i+=1,o=t.data.addSong,d=void 0===o?[]:o,a=(new Date).getTime(),t.setData({addSong:[].concat(e(d),[{time:a,show:!0}])}),r.next=6,new Promise((function(e){return setTimeout(e,1500)}));case 6:(i+=1)||t.setData({addSong:[]});case 8:case"end":return r.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[],tmsComponentName:"songlist"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/songlist/songlist.js'});require("modules/aiquting/components/songlist/songlist.js");