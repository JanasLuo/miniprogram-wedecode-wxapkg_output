$gwx14_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_25 || [];
function gz$gwx14_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTouchEnd'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'tapImage']],[[6],[[7],[3,'tapImage']],[3,'src']]],[1,'handleTouchMove'],[1,'']])
Z([[7],[3,'imgLoadList']])
Z([[6],[[7],[3,'touch']],[3,'onTouchMove']])
Z([3,'upload-files'])
Z(z[4])
Z([[7],[3,'images']])
Z([[6],[[7],[3,'item']],[3,'netUrl']])
Z([3,'handleLongTap'])
Z(z[3])
Z([3,'img-wrapper'])
Z([[6],[[7],[3,'item']],[3,'src']])
Z(z[11])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'src']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'src']],[[6],[[7],[3,'tapImage']],[3,'src']]]])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'item']],[3,'percent']],[1,0]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'percent']],[1,100]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'percent']],[[2,'-'],[1,1]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'percent']],[1,100]])
Z([[2,'>'],[1,18],[[6],[[7],[3,'images']],[3,'length']]])
Z([3,'onCancelDelete'])
Z([3,'onConfirmDelete'])
Z([3,'modal-tag'])
Z([[7],[3,'isShowDeleteModal']])
Z([3,'取消'])
Z([3,'删除'])
Z([3,'确定删除吗？'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_25=true;
var x=['./pages/showsubs/comments/components/file-upload/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_25_1()
var xGK=_mz(z,'view',['bindtouchend',0,'catchtouchmove',1],[],e,s,gg)
var oHK=_n('img-load')
_rz(z,oHK,'imgLoadList',2,e,s,gg)
_(xGK,oHK)
var fIK=_mz(z,'view',['bindtouchmove',3,'class',1,'id',2],[],e,s,gg)
var hKK=_v()
_(fIK,hKK)
var oLK=function(oNK,cMK,lOK,gg){
var tQK=_mz(z,'view',['bindlongpress',8,'bindtouchstart',1,'class',2,'data-src',3],[],oNK,cMK,gg)
var eRK=_v()
_(tQK,eRK)
if(_oz(z,12,oNK,cMK,gg)){eRK.wxVkey=1
}
var bSK=_v()
_(tQK,bSK)
if(_oz(z,13,oNK,cMK,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(tQK,oTK)
if(_oz(z,14,oNK,cMK,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(tQK,xUK)
if(_oz(z,15,oNK,cMK,gg)){xUK.wxVkey=1
}
var oVK=_v()
_(tQK,oVK)
if(_oz(z,16,oNK,cMK,gg)){oVK.wxVkey=1
}
eRK.wxXCkey=1
bSK.wxXCkey=1
oTK.wxXCkey=1
xUK.wxXCkey=1
oVK.wxXCkey=1
_(lOK,tQK)
return lOK
}
hKK.wxXCkey=2
_2z(z,6,oLK,e,s,gg,hKK,'item','index','{{item.netUrl}}')
var cJK=_v()
_(fIK,cJK)
if(_oz(z,17,e,s,gg)){cJK.wxVkey=1
}
cJK.wxXCkey=1
_(xGK,fIK)
var fWK=_mz(z,'modal',['bind:onCancel',18,'bind:onConfirm',1,'class',2,'isShow',3,'textCancel',4,'textConfirm',5,'title',6],[],e,s,gg)
_(xGK,fWK)
_(r,xGK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/comments/components/file-upload/index.wxml'] = [$gwx14_XC_25, './pages/showsubs/comments/components/file-upload/index.wxml'];else __wxAppCode__['pages/showsubs/comments/components/file-upload/index.wxml'] = $gwx14_XC_25( './pages/showsubs/comments/components/file-upload/index.wxml' );
	;__wxRoute = "pages/showsubs/comments/components/file-upload/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/comments/components/file-upload/index.js";define("pages/showsubs/comments/components/file-upload/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,i){try{var o=t[a](i),s=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(s).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(s)}("next")}))}}var n,r,a=require("../../../../../scripts/utils"),i=(n=a)&&n.__esModule?n:{default:n},o=require("miniprogram-computed"),s=(getApp(),[]),c=!1;Component({behaviors:[o],data:{images:[],isShowDeleteModal:!1,deleteIndex:null,clientX:0,clientY:0,tapImage:{},imgLoadList:["https://p0.meituan.net/scarlett/639df0e3e8082d0fe111cc0812d9356f897.png"],uploadFilesPosition:{top:0,left:0}},properties:{receivedImages:{type:Array,value:[]}},watch:{"images.**":function(e){c=!0,this.triggerEvent("bindGetImages",e)},receivedImages:function(e){e&&e.length>0&&0===this.data.images.length&&this.setData({images:e})}},attached:function(){var e=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.handleTouchMove=i.default.debounce(e.handleTouchMove.bind(e),100),t.next=3,require.async("../../../../../pages/reviewsub/scripts/_uploadImage").catch((function(t){e.reportError(t)}));case 3:e._uploadImage=t.sent;case 4:case"end":return t.stop()}}),t,e)})))()},methods:{choosePhoto:function(){var e=this,t=this.data.images;wx.chooseImage({count:18-t.length,sourceType:["album"],success:function(t){var n=e.getIllegalFilesIndex(t.tempFiles);n&&n.length>0&&wx.showToast({icon:"none",title:"图片最大为10MB，第"+n.join("、")+"张图片超出大小",duration:3e3});var r=t.tempFilePaths.filter((function(e,t){return!n.includes(t+1)}));e.uploadPhotos(r)}})},getIllegalFilesIndex:function(e){if(!e||0===e.length)return[];for(var t=[],n=0;n<e.length;n++)e[n].size>10485760&&t.push(n+1);return t},uploadPhotos:function(t){var n=this;if(t&&0!==t.length){var r=this.data.images,a=t.map((function(e){return{src:e,percent:0,netUrl:""}}));this.setData({images:[].concat(e(r),e(a))});for(var i=0;i<a.length;i++)!function(e){var t=n.data.images,r=a[e].src,i=t.findIndex((function(e){return e.src===r}));n._uploadImage(r).then((function(e){e?(t[i].percent=100,t[i].netUrl=e,n.setData({images:t})):(t[i].percent=-1,n.setData({images:t}))})).catch((function(e){n.reportError(e)}))}(i)}},reUploadPhoto:function(e){var t=this,n=e.currentTarget.dataset.src,r=this.data.images,a=r.findIndex((function(e){return e.src===n}));r[a].percent=0,this.setData({images:r}),this._uploadImage(n).then((function(e){e?(r[a].percent=100,r[a].netUrl=e,t.setData({images:r})):(r[a].percent=-1,t.setData({images:r}))})).catch((function(e){t.reportError(e)}))},handleTouchEnd:function(e){this.setData({tapImage:{}})},handleTouchMove:(r=t(regeneratorRuntime.mark((function e(t){var n,r,a,i,o,s,c,u,l;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.touches[0],r=n.clientX,a=n.clientY,i=this.data,o=i.images,s=i.tapImage,e.next=4,this.getImageFromPosition(r,a);case 4:(c=e.sent)&&c.src&&c.src!==s.src&&s.src&&(u=o.find((function(e){return e.src===s.src})),l=o.findIndex((function(e){return e.src===c.src})),(o=o.filter((function(e){return e.src!==s.src}))).splice(l,0,u),this.setData({images:o}));case 6:case"end":return e.stop()}}),e,this)}))),function(e){return r.apply(this,arguments)}),handleLongTap:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var r,a,i,o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.touches[0],a=r.clientX,i=r.clientY,t.next=3,n.getImageFromPosition(a,i);case 3:o=t.sent,n.setData({tapImage:o});case 5:case"end":return t.stop()}}),t,n)})))()},getImageFromPosition:function(e,n){var r=this;return t(regeneratorRuntime.mark((function t(){var a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!c){t.next=4;break}return t.next=3,r.calcImages();case 3:c=!1;case 4:return a=s.find((function(t){return t.top<=n&&t.bottom>=n&&t.left<=e&&t.right>=e})),t.abrupt("return",a);case 6:case"end":return t.stop()}}),t,r)})))()},calcImages:function(){var e=this;return new Promise((function(t){var n=wx.createSelectorQuery().in(e);n.selectAll(".img-wrapper").boundingClientRect((function(e){s=e&&0!==e.length?e.map((function(e){return{src:e.dataset.src,top:e.top,right:e.right,bottom:e.bottom,left:e.left}})):[],t(s)})),n.exec()}))},getUploadFilesRect:function(){var e=this;return new Promise((function(t){var n=wx.createSelectorQuery().in(e);n.select(".upload-files").boundingClientRect((function(e){e&&t({top:e.top,left:e.left})})),n.exec()}))},handleShowDeleteModal:function(e){var t=(this.data.images,e.currentTarget.dataset.index);this.setData({deleteIndex:t,isShowDeleteModal:!0})},onConfirmDelete:function(){var e=this.data,t=e.deleteIndex,n=e.images;n.splice(t,1),this.setData({images:n,isShowDeleteModal:!1})},onCancelDelete:function(){this.setData({isShowDeleteModal:!1})},previewImage:function(e){var t=e.currentTarget.dataset.src;wx.previewImage({current:t,urls:this.data.images.map((function(e){return e.src}))})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/comments/components/file-upload/index.js'});require("pages/showsubs/comments/components/file-upload/index.js");