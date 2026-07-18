$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'songs']])
Z([3,'index'])
Z([3,'addSongoforderedList'])
Z([3,'list-row'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z([3,'ordered'])
Z([[7],[3,'showSurge']])
Z([3,'list-name'])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./modules/songrequest/components/songlist/songlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var b3=_v()
_(r,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'view',['catchtap',2,'class',1,'data-songId',2,'data-subId',3,'hoverClass',4],[],o6,x5,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,7,o6,x5,gg)){o0.wxVkey=1
}
var cAB=_n('view')
_rz(z,cAB,'class',8,o6,x5,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,9,o6,x5,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,10,o6,x5,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(h9,cAB)
o0.wxXCkey=1
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,0,o4,e,s,gg,b3,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/songlist/songlist.wxml'] = [$gwx16_XC_5, './modules/songrequest/components/songlist/songlist.wxml'];else __wxAppCode__['modules/songrequest/components/songlist/songlist.wxml'] = $gwx16_XC_5( './modules/songrequest/components/songlist/songlist.wxml' );
	;__wxRoute = "modules/songrequest/components/songlist/songlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/songlist/songlist.js";define("modules/songrequest/components/songlist/songlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=a(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=a(require("../../logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var s=0,d=["none","offline"];Component({properties:{songs:{type:Array},showSurge:{type:Boolean,value:!1}},data:{songid:"",showAdd:!1,network:!0,addSong:[]},ready:function(){var e=this;return n(r.default.mark((function t(){var n,o,a,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var r=t.networkType,n=void 0===r?"":r,o=!d.includes(n);e.setData({network:o})})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:n=t.sent,o=n.networkType,a=void 0===o?"":o,s=!d.includes(a),e.setData({network:s});case 8:case"end":return t.stop()}}),t)})))()},methods:{addSongoforderedList:function(e){var a=this;return n(r.default.mark((function n(){var s,d,i,u,c,g,v,f,l,p,w,m,h,b,x,k,S,y;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=e.currentTarget,d=(void 0===s?{}:s).dataset,u=(i=void 0===d?{}:d).songid,c=void 0===u?"":u,g=i.subid,v={songId:c,songSubId:void 0===g?"":g},f=a.data,l=f.songs,p=void 0===l?[]:l,w=f.network,r.prev=5,r.next=8,o.default.addsongoforderedlist(v);case 8:return m=r.sent,h=m.songId,b=void 0===h?"":h,x=m.songSubId,k=void 0===x?"":x,S=p.map((function(e){var r=t({},e);return e.id===b&&(r.subId=k,r.ordered=!0),r})),r.next=16,a.asyncOrdered(c);case 16:return wx.showToast({icon:"none",title:"添加成功"}),a.triggerEvent("uploadList",{songId:c,songList:S}),r.next=20,a.addSongAnimation();case 20:r.next=28;break;case 22:r.prev=22,r.t0=r.catch(5),y=r.t0.errCode,13003===(void 0===y?0:y)&&(r.t0.errMsg="已点歌曲列表数量超出范围"),""!==r.t0.errMsg&&w||(r.t0.errMsg="操作失败"),wx.showToast({icon:"none",title:"".concat(r.t0.errMsg)});case 28:a.setData({songid:c});case 29:case"end":return r.stop()}}),n,null,[[5,22]])})))()},toTop:function(e){var a=this;return n(r.default.mark((function n(){var s,d,i,u,c,g,v,f,l,p,w,m,h,b,x;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=e.currentTarget,d=(void 0===s?{}:s).dataset,u=(i=void 0===d?{}:d).songid,c=void 0===u?"":u,g=i.subid,v={songId:c,songSubId:void 0===g?"":g},f=a.data.songs,l=void 0===f?[]:f,r.prev=5,r.next=8,o.default.topthesongoforderedlist(v);case 8:p=r.sent,w=p.songId,m=void 0===w?"":w,h=p.songSubId,b=void 0===h?"":h,x=l.map((function(e){var r=t({},e);return e.id===m&&(r.subId=b,r.ordered=!0),r})),a.triggerEvent("uploadList",{songId:c,songList:x}),wx.showToast({title:"置顶成功"}),r.next=24;break;case 18:r.prev=18,r.t0=r.catch(5),13003===r.t0.errCode&&(r.t0.errMsg="已点歌曲列表数量超出范围"),""===r.t0.errMsg&&(r.t0.errMsg="置顶失败"),wx.showToast({icon:"none",title:"".concat(r.t0.errMsg)});case 24:case"end":return r.stop()}}),n,null,[[5,18]])})))()},asyncOrdered:function(e){var o=this;return n(r.default.mark((function n(){var a,s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:a=o.data.songs,s=(void 0===a?[]:a).map((function(r){var n=r.id,o=r.ordered;return n===e&&(o=!0),t(t({},r),{},{ordered:o})})),o.setData({songs:s});case 3:case"end":return r.stop()}}),n)})))()},addSongAnimation:function(){var t=this;return n(r.default.mark((function n(){var o,a,d;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s+=1,o=t.data.addSong,a=void 0===o?[]:o,d=(new Date).getTime(),t.setData({addSong:[].concat(e(a),[{time:d,show:!0}])}),r.next=6,new Promise((function(e){return setTimeout(e,1500)}));case 6:(s+=1)||t.setData({addSong:[]});case 8:case"end":return r.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"addSongoforderedList",type:"catch:tap"}],tmsComponentName:"songlist"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/songlist/songlist.js'});require("modules/songrequest/components/songlist/songlist.js");