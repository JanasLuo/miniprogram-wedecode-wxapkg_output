/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx28 || [];
function gz$gwx28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_1)return __WXML_GLOBAL__.ops_cached.$gwx28_1
__WXML_GLOBAL__.ops_cached.$gwx28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cash-back-progress'])
Z([[7],[3,'showProgress']])
Z([[6],[[7],[3,'progress']],[3,'point']])
Z([a,[3,'point '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'item']],[3,'pos']],[1,20]],[1,'point-left'],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'item']],[3,'pos']],[1,80]],[1,'point-right'],[1,'point-mid']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'rate']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'rate']],[1,100]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'rate']],[1,0]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'rate']],[1,100]]])
})(__WXML_GLOBAL__.ops_cached.$gwx28_1);return __WXML_GLOBAL__.ops_cached.$gwx28_1
}
function gz$gwx28_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_2)return __WXML_GLOBAL__.ops_cached.$gwx28_2
__WXML_GLOBAL__.ops_cached.$gwx28_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rain'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx28_2);return __WXML_GLOBAL__.ops_cached.$gwx28_2
}
function gz$gwx28_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_3)return __WXML_GLOBAL__.ops_cached.$gwx28_3
__WXML_GLOBAL__.ops_cached.$gwx28_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-modal'])
Z([3,'share-invoker'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_3);return __WXML_GLOBAL__.ops_cached.$gwx28_3
}
__WXML_GLOBAL__.ops_set.$gwx28=z;
__WXML_GLOBAL__.ops_init.$gwx28=true;
var nv_require=function(){var nnm={"p_./pages/cinemasub/tpl/_seat-tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/cinemasub/seat.wxml']={};
f_['./pages/cinemasub/seat.wxml']['tools'] =f_['./pages/cinemasub/tpl/_seat-tools.wxs'] || nv_require("p_./pages/cinemasub/tpl/_seat-tools.wxs");
f_['./pages/cinemasub/seat.wxml']['tools']();

f_['./pages/cinemasub/tpl/_seat-tools.wxs'] = nv_require("p_./pages/cinemasub/tpl/_seat-tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_SHARE_STATUS = ({'nv_SHARE':0,'nv_ORDERED':5,'nv_PAID':10,});function nv_getSubmitButtonText(nv_totalPrice,nv_shareSeat){var nv_result = '';var nv_guestTimerShow = false;if (!nv_shareSeat.nv_role){nv_result = nv_totalPrice === '' ? '请先选座':'¥' + nv_totalPrice.nv_toString() + ' 确认选座'} else if (nv_shareSeat.nv_role){nv_shareSeat.nv_remainTime = nv_shareSeat.nv_remainTime || '';if (nv_shareSeat.nv_role === 'guest'){if (nv_shareSeat.nv_status !== nv_SHARE_STATUS.nv_SHARE){nv_result = '好友已下单，去首页逛逛'} else if (nv_shareSeat.nv_needGuestConfirm){nv_result = nv_shareSeat.nv_guestModify ? '确认修改' + nv_shareSeat.nv_remainTime:'确认选座' + nv_shareSeat.nv_remainTime} else if (nv_shareSeat.nv_guestSeats.nv_length > 0){nv_result = '选座成功，去首页逛逛'} else {nv_result = '请先选座 ' + nv_shareSeat.nv_remainTime}} else if (nv_shareSeat.nv_role === 'host'){nv_result = nv_totalPrice === '' ? '请先选座':'¥' + nv_totalPrice.nv_toString() + ' 确认选座';nv_result = nv_result + ' ' + nv_shareSeat.nv_remainTime}};return(nv_result)};function nv_showGuestShareSelection(nv_shareSeat,nv_selectedData){var nv_result = false;if (nv_shareSeat.nv_role !== 'guest'){nv_result = false} else if (nv_shareSeat.nv_status !== 0){nv_result = false} else if (nv_shareSeat.nv_needGuestConfirm && nv_shareSeat.nv_needConfrimSeats.nv_length > 0){nv_result = true} else if (!nv_shareSeat.nv_needGuestConfirm && nv_shareSeat.nv_guestSeats.nv_length > 0){nv_result = true};return(nv_result)};function nv_filterGuestsSelection(nv_selectedData,nv_guestSeats){var nv_selectionMap = ({});var nv_result = [];for(var nv_i = 0;nv_i < nv_guestSeats.nv_length;nv_i++){var nv_item = nv_guestSeats[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];var nv_key = nv_item.nv_sectionId + '' + nv_item.nv_columnId + '' + nv_item.nv_rowId;nv_selectionMap[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] = nv_key};for(var nv_j = 0;nv_j < nv_selectedData.nv_length;nv_j++){var nv_it = nv_selectedData[((nt_2=(nv_j),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))];var nv_k = nv_it.nv_regionId + '' + nv_it.nv_columnId + '' + nv_it.nv_rowId;if (nv_selectionMap[((nt_3=(nv_k),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))]){nv_result.nv_push(nv_it)}};return(nv_result)};nv_module.nv_exports.nv_getSubmitButtonText = nv_getSubmitButtonText;nv_module.nv_exports.nv_showGuestShareSelection = nv_showGuestShareSelection;nv_module.nv_exports.nv_filterGuestsSelection = nv_filterGuestsSelection;return nv_module.nv_exports;}

var x=['./pages/cinemasub/tpl/_cash-back-progress.wxml','./pages/cinemasub/tpl/_rain.wxml','./pages/cinemasub/tpl/_share-seat.wxml'];d_[x[0]]={}
d_[x[0]]["cash-back-progress"]=function(e,s,r,gg){
var z=gz$gwx28_1()
var b=x[0]+':cash-back-progress'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_cash-back-progress.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',3,cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,4,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,5,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,6,cF,fE,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,2,oD,e,s,gg,xC,'item','index','')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["rain"]=function(e,s,r,gg){
var z=gz$gwx28_2()
var b=x[1]+':rain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_rain.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx28_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["share-modal"]=function(e,s,r,gg){
var z=gz$gwx28_3()
var b=x[2]+':share-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_share-seat.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["share-invoker"]=function(e,s,r,gg){
var z=gz$gwx28_3()
var b=x[2]+':share-invoker'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cinemasub/tpl/_share-seat.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx28_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/tpl/_cash-back-progress.wxml'] = [$gwx28, './pages/cinemasub/tpl/_cash-back-progress.wxml'];else __wxAppCode__['pages/cinemasub/tpl/_cash-back-progress.wxml'] = $gwx28( './pages/cinemasub/tpl/_cash-back-progress.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/tpl/_rain.wxml'] = [$gwx28, './pages/cinemasub/tpl/_rain.wxml'];else __wxAppCode__['pages/cinemasub/tpl/_rain.wxml'] = $gwx28( './pages/cinemasub/tpl/_rain.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/tpl/_share-seat.wxml'] = [$gwx28, './pages/cinemasub/tpl/_share-seat.wxml'];else __wxAppCode__['pages/cinemasub/tpl/_share-seat.wxml'] = $gwx28( './pages/cinemasub/tpl/_share-seat.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/scripts/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t={base:"transition: opacity .2s ease-out; position: fixed; z-index: 100; left: 0; top: 0; background: rgba(33, 33, 33, 0.7);",init:"opacity: 0;",show:"opacity: 1; bottom: 0; right: 0;",hide:"opacity: 0; bottom: 0; right: 0;"};module.exports=function(a,o){var i={current:[],page:"position: absolute; height: 100%;",overlay:[t.base,t.init].join("")},e=function(t,a){var o=this.data.modal;a.base="transition: transform .2s ease-out; position: fixed; z-index: 200; left: 0; right: 0; overflow: hidden; background: #fff;",a.height=a.height||"80%",a.init="bottom: 0; transform: translate(0, 100%); height: 0;",a.show="bottom: 0; transform: translate(0, 0); height: "+a.height+";",a.hide="bottom: 0; transform: translate(0, 100%); height: "+a.height+";",o[t]=[a.base,a.init].join(""),this.setData({modal:o})},n=function(a,o){var i=this.data.modal;i.current.push(a),i["overlay-"+a]=i.overlay=[t.base,t.show].join(""),i["isShow-"+a]=!0,i[a]=[o.base,o.show].join(""),o.noBottom&&(i["overlay-"+a]=i["overlay-"+a].replace("bottom: 0;","")),this.setData({modal:i})},r=function(a,o){var i=this.data.modal;if(i.current&&i.current.length){i["overlay-"+a]=i.overlay=[t.base,t.hide].join(""),i[a]=[o.base,o.hide].join(""),i["isShow-"+a]=!1,this.setData({modal:i});var e=this;setTimeout((function(){var i=e.data.modal;i.current=i.current.filter((function(t){return t!==a})),i["overlay-"+a]=i.overlay=[t.base,t.init].join(""),i[a]=[o.base,o.init].join(""),e.setData({modal:i})}),200)}},s=function(t,a){~this.data.modal.current.indexOf(t)?r.apply(this,arguments):n.apply(this,arguments)};for(var h in a.onTapModalOverlay=function(){var t=this.data.modal.current.slice(-1)[0];t&&a[t].hide()},o)o.hasOwnProperty(h)&&(a[h]={show:n.bind(a,h,o[h]),hide:r.bind(a,h,o[h]),toggle:s.bind(a,h,o[h])},e.call({data:{modal:i},setData:function(){}},h,o[h]));a.setData({modal:i})}}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/scripts/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/sub-package/components/likeShare/_rgbUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t={makeRGB:function(t){return["rgb(",t,")"].join("")},mapPalette:function(t){var n=[];for(var i in t)n.push(this.frmtPobj(i,t[i]));return n.sort((function(t,n){return n.count-t.count})),n},fitPalette:function(t,n){if(t.length>n)return t.slice(0,n);for(var i=t.length-1;i<n-1;i++)t.push(this.frmtPobj("0,0,0",0));return t},frmtPobj:function(t,n){return{name:this.makeRGB(t),count:n}},PALETTESIZE:10,RGBaster:{},canvasId:"",imagePath:"",options:{},retrySum:100,colors:function(t,n,i){var e=this;this.canvasId=n,this.imagePath=t,this.options=i;var a=i.width||150,r=i.height||100,s=wx.createCanvasContext(n);s.drawImage(t,0,0,a,r),s.draw(),setTimeout((function(){var t=e;wx.canvasGetImageData({canvasId:n,x:0,y:0,width:a,height:r/3,success:function(n){t.calculate(n.data,i)},fail:function(t){i.fail&&i.fail(t)}})}),300)},calculate:function(t,n){for(var i=(n=n||{}).exclude||[],e=n.paletteSize||this.PALETTESIZE,a={},r="",s=[],o=0;o<t.length;o+=4)s[0]=t[o],s[1]=t[o+1],s[2]=t[o+2],r=s.join(","),-1===s.indexOf(void 0)&&0!==t[o+3]&&-1===i.indexOf(this.makeRGB(r))&&(a[r]=r in a?a[r]+1:1);if(n.success){var u=this.fitPalette(this.mapPalette(a),e+1);if(u[0].name==u[1].name&&"rgb(0,0,0)"==u[1].name){if(!(this.retrySum--<=0))return void this.colors(this.imagePath,this.canvasId,this.options);u.length=0,u.push(this.frmtPobj("0,0,0",0)),u.push(this.frmtPobj("0,0,0",1))}n.success({dominant:u[0].name,secondary:u[1].name,palette:u.map((function(t){return t.name})).slice(1)})}},invertColor:function(t){var n=t.slice(4,t.length-1).split(",");return"rgb("+(255-n[0])+","+(255-n[1])+","+(255-n[2])+")"},rgbToHex:function(t){for(var n=t.toString().match(/\d+/g),i="#",e=0;e<3;e++)i+=("0"+Number(n[e]).toString(16)).slice(-2);return i},isLight:function(t){var n=t.toString().match(/\d+/g);return.213*n[0]+.715*n[1]+.072*n[2]>127.5}};module.exports.utils=t}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/sub-package/components/likeShare/_rgbUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/tpl/_cash-back-progress.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/tpl"),e=getApp();module.exports=t.extends({key:"progress",data:{showProgress:!1,progress:{}},fetchActivityInfo:function(t){var o=this;return e.request().get("/showbook/activity/rate.json").query(t).host("api").header({token:e.$user.token,"content-type":"application/json"}).end().then((function(t){var r=t.body.data;if(r){var s=r.activityGradeJson,a=r.exceed,i=r.hitActivityShow,n=r.rate,h=r.shareContent;if(e.showBook.isActivity=!!i,e.showBook.isLimit=!!a,i){for(var p=s,c=0,l=p.length-1;p.length,l>=0;c++,l--)p[c].pos=p[c].rate,p[l].pos=p[l].rate,0!==c&&l!==p.length-1&&(Math.abs(p[c].rate-p[c-1].rate)<25&&(p[c-1].rate<20||p[c-1].rate!==p[c-1].pos)&&(p[c].pos=p[c-1].pos),Math.abs(p[l].rate-p[l+1].rate)<25&&(p[l+1].rate>80||p[l+1].rate!==p[l+1].pos)&&(p[l].pos=p[l+1].pos));o.setData({showProgress:!0,progress:{point:s,rate:n,len:s.length},limit:a,shareImg:h.shareImageUrl,title:h.shareTitle,jumpUrl:h.shareJumpUrl})}}return e.showBook.isActivity})).catch((function(t){throw e.showBook.isActivity=!1,e.showBook.isLimit=!1,t}))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/tpl/_cash-back-progress.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/tpl/_rain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var n=[],e=!0,a=!1,o=void 0;try{for(var r,h=t[Symbol.iterator]();!(e=(r=h.next()).done)&&(n.push(r.value),!i||n.length!==i);e=!0);}catch(t){a=!0,o=t}finally{try{!e&&h.return&&h.return()}finally{if(a)throw o}}return n}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../../../scripts/tpl");getApp();module.exports=i.extends({key:"rain",NUM:20,DURATION_MIN:4e3,DURATION_MAX:6e3,DELAY:2e3,TIMING_FUNCTION:"linear",main:0,height:0,width:0,photo_with:44,TRANSLATEX:.3,timer:null,HASRAIN:!1,IMG_MAP:{},previousCount:0,data:{points:[],show:!0},queueAnimation:function(t,i){var n=this;if(0!==this.main&&0!==this.height&&0!==this.width&&this.HASRAIN){this.timer&&clearTimeout(this.timer);var e=!1;this.previousCount>t&&(e=!0),this.previousCount=t;var a=this.data.points.map((function(t){return t.animation.option.transition.duration=0,t.animation.translate(0,0).rotate(t.rotate).step(),t.animationData=t.animation.export(),t}));if(this.setData({points:a}),this.IMG_MAP[t]){var o=this.IMG_MAP[t],r=this.data.points.map((function(t){return t.animation.option.transition.duration=1.5*n.getRandomNumberInRange(n.DURATION_MIN,n.DURATION_MAX),t.animation.translate(t.animation.__x,t.animation.__y).rotate(t.rotate).step(),t.animationData=t.animation.export(),t.imgURL=o,t}));this.timer=setTimeout((function(){n.setData({points:r,show:!0})}),e||i?100:this.DELAY)}}},configRainAnimation:function(i,n,e,a){var o=this;return this.DELAY=n,this.IMG_MAP=e,this.HASRAIN=i&&Object.keys(e).length>0&&1===a,this.HASRAIN?this.getPlayAreaHeight().then((function(i){var n=t(i,3),e=n[0],a=n[1],r=n[2];o.main=Number(e),o.height=Number(a),o.width=Number(r),o.photo_with=44*o.width/375;for(var h=[],s=0;s<o.NUM;s++){var u=o.getflooryRandInt(o.width-o.photo_with),m=-o.getflooryRandInt(o.main)-o.photo_with,c=o.getRandomRotate();h.push({left:u,top:m,animation:o.getAnimation(u,m),rotate:c})}o.setData({points:h})})).catch((function(t){return o.page.handleError(t)})):void this.setData({show:!1})},getAnimation:function(t,i){var n=wx.createAnimation({timingFunction:this.TIMING_FUNCTION}),e=this.height-i,a=this.getflooryRandInt(this.width*this.TRANSLATEX);return((a*=Math.random()>.5?1:-1)+t+this.photo_with>this.width||a+t<0)&&(a=-a),n.__x=a,n.__y=e,n},getflooryRandInt:function(t){return Math.floor(Math.random()*t)},getRandomRotate:function(){var t="";return Math.random()>.5&&(t="-"),t+Math.floor(25*Math.random())},getRandomNumberInRange:function(t,i){return Math.random()*(i-t)+t},getPlayAreaHeight:function(){return Promise.all([this.promiseifySelector(".seat-block"),this.promiseifySelector(".main")]).then((function(i){var n=t(i,2),e=n[0];return[n[1].height,e.height,e.width]}))},promiseifySelector:function(t){return new Promise((function(i,n){wx.createSelectorQuery().select(t).boundingClientRect((function(t){var e=t.height,a=t.width;e&&a?i({height:e,width:a}):n(null)})).exec()}))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/tpl/_rain.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/cinemasub/tpl/_share-seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t){Object.keys(t).forEach((function(s){e[s]=t[s]}))}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(e[a]=s[a])}return e},s=require("../../../scripts/tpl"),a=getApp(),i={SHARE:0,ORDERED:5,PAID:10},n={handleFirstLoad:function(){var e=this;this.page.showShareModal=this.showShareModal.bind(this),this.page.hideShareModal=this.hideShareModal.bind(this),this.page.getSeatShareCard=this.getSeatShareCard.bind(this),this.page.alertCannotShare=this.alertCannotShare.bind(this),this.page.hideShareToast=this.hideShareToast.bind(this),this.setData({canShare:!a.get("forbidShowShare")&&!0,role:"host",host:this.host},(function(){e.refreshChoosingInfo()}))},showShareModal:function(){this.page.stats("view","b_movie_rmitssvm_mv"),a.store.set("seatShareModalCount",1),this.setData({showModal:!0})},hideShareModal:function(){this.page.stats("b_movie_rmitssvm_mc"),this.setData({showModal:!1,modalShowCount:1})},getSeatShareCard:function(){var e=this,t=this.uniqueId,s=this.remainMillis,i=this.sharePath,n=this.page.options,r=n.seqNo,o=n.showId;r=Number(r),o=Number(o);var h=a.getUser(),d=h.userId,u=h.token,c="请你免费看电影，限时15分钟，快去选座吧～";this.data.showModal&&this.hideShareModal();var l=function(){try{var t=a.getPropSafely("page.data.selectedData.length",e,0);e.page.stats("b_movie_ocqpqp9t_mc",{custom:{user_id:e.userId,incite_seat:e.incite_seat,seat_info:t}})}catch(e){}};if(t&&s>0)return l(),{title:c,path:i};this.seqNo=r,this.showId=o,this.userId=d,this.token=u,this.role="host",this.host=d,this.incite_seat=this.host===this.userId?0:1;var f=this.getUniqueIdFromCache(Number(new Date)),m="/pages/cinemasub/seat?seqNo="+r+"&showId="+o+"&host="+d;if(f)this.uniqueId=f.uniqueId,this.chooseSeat({selectedData:this.page.data.selectedData}),this.refreshChoosingInfo();else{var g=Number(new Date),v=this.generateUniqueId(g);this.remainMillis=9e5,this.uniqueId=v.uniqueId;var I=this.page.data.selectedData.map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));a.request().post("/seat/share/launch.json").header({token:u}).send({seatLocationVOs:I,seqNo:r,channelId:a.channelId,uniqueId:this.uniqueId}).host("api").ta().end().then((function(t){t.body.success&&(e.saveUniqueId(g),e.refreshChoosingInfo())})).catch((function(t){e.page.reportError(t),t.reported=!0}))}return this.setData({role:"host",host:d}),m=m+"&uniqueId="+this.uniqueId,m="/pages/movie/index?redirect="+encodeURIComponent(m),this.sharePath=m,l(),{title:c,path:m}},onGetNewChoosingInfo:function(e){var s=this,a=e.selectedSeatVOList,n=void 0===a?[]:a,r=e.remainMillis,o=e.shareResult,h=o===i.PAID;if(this.status=o,this.changeAll=this.status===i.ORDERED,this.status===i.PAID)return this.unLoad((function(){s.firstLoad=!0,s.initAfterSeatShare(!0,!0)})),!0;this.remainMillis=r;var d=this.page.data.selectedData;this.selected=n.map((function(e){var s=e.userId,a=e.avatarUrl,i=e.role,n=e.seatLocationVO;return n.seatType=n.seatType||"N",t({userId:s,avatarUrl:a,role:0===i?"host":"guest"},n)}));var u=this.diffDeleted(d,this.selected);return this.page.findSelectedSeats(this.selected,"",!0,u),this.setData({status:this.status,canChangeAll:this.canChangeAll},(function(){s.firstLoad=!1})),h},generateUniqueId:function(e){return{timestamp:e,uniqueId:Number(""+e+Math.floor(1e4*Math.random()))}},getUniqueIdFromCache:function(e){var t=void 0,s=this.seqNo+"-"+this.showId,i=a.store.get("shareSeatCache")||{};return i[s]&&(e-9e5>i[s].timestamp?(delete i[s],a.store.set("shareSeatCache",i)):t=i[s]),t},saveUniqueId:function(e){var t=this.uniqueId,s=this.seqNo,i=this.showId,n=a.store.get("shareSeatCache")||{};n[s+"-"+i]={uniqueId:t,timestamp:e},a.store.set("shareSeatCache",n)},notifySubmitOrder:function(e){var t=this,s=a.getUser().token,n=a.getPropSafely("page.data.selectedData",this,[]).map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));a.request().post("/seat/share/notify/order.json").header({token:s}).send({orderId:e,seatLocationVOs:n,uniqueId:this.uniqueId}).host("api").ta().end().then((function(s){if(s.body.success){t.status=i.ORDERED,t.setData({status:t.status}),clearInterval(t.queryInterval);var n=a.getPropSafely("page.data.selectedData.length",t);t.page.stats("b_movie_xjfqjf3v_mc",{custom:{order_id:e,user_id:t.userId,incite_seat:t.incite_seat,seat_info:n}})}})).catch((function(e){t.page.reportError(e),e.reported=!0}))},handleTimeout:function(){var e=a.page().route,t=this;"pages/cinemasub/seat"===e&&this.role&&(t.page.stats("view","b_movie_vhdwev0f_mv"),t.unLoad((function(){wx.showModal({title:"选座已失效",content:"抱歉，由于下单超时，订单已失效，请重新发起邀请",showCancel:!1,confirmText:"知道了",complete:function(){t.page.stats("b_movie_vhdwev0f_mc"),t.initAfterSeatShare(!0,!0)}})})))},chooseSeat:function(e){var t=this,s=e.selectedData,i=void 0===s?[]:s,n=e.recommend,r=e.cancel,o=e.isDelete,h=i.map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));this.requestPick(h).then((function(){n?t.page.stats("b_movie_cz0216rl_mc",{custom:{user_id:t.userId,incite_seat:t.incite_seat}}):t.page.stats(r?"b_movie_ypm6ssag_mc":"b_movie_po33w88t_mc",{custom:{user_id:t.userId,incite_seat:t.incite_seat}}),o&&t.page.stats("b_movie_0v1mfrjw_mc")})).catch((function(e){var s=a.getPropSafely("res.data.error.code",e);if(2001===s)t.handleTimeout();else if(2003===s){var i=a.getPropSafely("res.data.error.message",e,"超出最大购买数量");t.page.toast(i)}else t.page.reportError(e);e.reported=!0}))},beforeChangeSeat:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.seatUserId,e.checked,!1},alertCannotShare:function(){this.page.toast("您已下单，不能再邀请好友选座啦～")}},r={handleFirstLoad:function(){var e=this;this.setData({canShare:!1,role:"guest",host:this.host},(function(){e.refreshChoosingInfo()}))},onGetNewChoosingInfo:function(e){var s=this,a=e.selectedSeatVOList,n=void 0===a?[]:a,r=e.remainMillis,o=e.shareResult;this.status=o,this.remainMillis=r,this.canChange=this.status===i.SHARE;var h=this.selected,d=[];if(this.selected=n.map((function(e){var a=e.userId,i=e.avatarUrl,n=e.role,r=e.seatLocationVO;return r.seatType=r.seatType||"N",a===s.userId&&d.push(t({},e.seatLocationVO)),t({userId:a,avatarUrl:i,role:0===n?"host":"guest"},r)})),this.firstLoad&&d.length>0&&(this.needGuestConfirm=!1),!this.firstLoad&&this.needGuestConfirm){var u=[],c=[],l={};this.selected.forEach((function(e){var t=e.rowId,a=e.columnId,i=e.sectionId;e.userId!==s.userId&&(u.push(e),l[i+"-"+t+"-"+a]=!0)})),this.page.data.selectedData.forEach((function(e){var t=e.rowId,a=e.columnId,i=e.regionId;e.userId!==s.userId||l[i+"-"+t+"-"+a]||(u.push(e),c.push(e))})),d=c,this.selected=u}var f=this.diffDeleted(h,this.selected);this.page.findSelectedSeats(this.selected,"",!0,f),this.setData({guestSeats:d,status:this.status,needGuestConfirm:this.needGuestConfirm,canChange:this.canChange},(function(){s.firstLoad=!1}))},handleTimeout:function(){var e=this;this.role&&(this.page.stats("view","b_movie_6pgxwprw_mv"),this.unLoad((function(){wx.showModal({title:"选座已失效",content:"好友超时未下单，该订单已失效",showCancel:!1,confirmText:"去首页",complete:function(){e.page.stats("b_movie_6pgxwprw_mc"),a.goto("/pages/movie/index")}})})))},changeSeat:function(){var e=this;this.needGuestConfirm=!0;var t=a.getPropSafely("page.data.selectedData",this,[]),s=[];t.forEach((function(t){t.userId===e.userId&&s.push(t)})),this.needConfrimSeats=s,this.setData({needGuestConfirm:!0,needConfrimSeats:s})},chooseSeat:function(e){var t=e.recommend,s=e.cancel,a=e.isDelete;this.changeSeat(),t?this.page.stats("b_movie_cz0216rl_mc",{custom:{user_id:this.userId,incite_seat:this.incite_seat}}):this.page.stats(s?"b_movie_ypm6ssag_mc":"b_movie_po33w88t_mc",{custom:{user_id:this.userId,incite_seat:this.incite_seat}}),a&&this.page.stats("b_movie_0v1mfrjw_mc",{custom:{user_id:this.userId,incite_seat:this.incite_seat}})},confirmSeat:function(e){var t=this,s=e.selectedData,n=void 0===s?[]:s,r=this.userId,o=this.needGuestConfirm,h=this.status,d=this.data.guestSeats;if(h!==i.SHARE)return a.goto("/pages/movie/index"),void this.page.stats("b_movie_6v5m0i55_mc");if(!o&&d.length>0)return a.goto("/pages/movie/index"),void this.page.stats("b_movie_5g71hb3r_mc");if(o){this.subscribeMessage();var u=n.map((function(e){return{rowId:e.rowId,columnId:e.columnId,sectionId:e.regionId}}));this.requestPick(u).then((function(e){var s=e.body,a=s.success,i=s.data;if(a){t.page.toast("选座成功，请等待邀请者支付");var n=i.filter((function(e){return e.userId===r}));t.setData({guestSeats:n,needGuestConfirm:!1,needConfrimSeats:[],guestModify:!0},(function(){t.needGuestConfirm=!1,t.needConfrimSeats=[],t.page.stats("b_movie_xjfqjf3v_mc",{custom:{user_id:t.userId,incite_seat:1,seat_info:n.length}})}))}})).catch((function(e){var s=a.getPropSafely("res.data.error.code",e);if(2001===s)t.handleTimeout();else if(2003===s){var i=a.getPropSafely("res.data.error.message",e,"超出最大购买数量");t.page.toast(i)}else 2002===s?(t.unLoad(),wx.showModal({title:"选座失败",content:"好友已下单",showCancel:!1,confirmText:"去首页",complete:function(){t.remainMillis=0,t.setData({remainTime:""}),a.goto("/pages/movie/index")}})):t.page.reportError(e);e.reported=!0}))}},beforeChangeSeat:function(e){var t=e.seatUserId;return this.status!==i.SHARE||(!t||t!==this.userId)&&!!t},subscribeMessage:function(){var e=this,t=getApp(),s=t.page();if(s&&"pages/cinemasub/seat"===s.route){var a=t.store.get("share-seats-auth")||{};if(!a[this.uniqueId]){var i=["kNcXXzGWquhffWXqHuQJetMgxaPuhK0shQ5m1Id6aTw"];return s.requestSubscribeMessage({tpls:i,biz:s.SM_BIZ_ENUM.ORDER,scene:this.uniqueId,isShowGuide:!0,isShowReOpenGuide:!0,guideText:"允许后将收到购票成功提醒"}).then((function(n){var r=n.type,o=n.success,h=n.value,d=void 0===h?{}:h;o&&"single"===r&&d[i[0]]&&d[i[0]].toString().indexOf("accept")>-1&&(a[e.uniqueId]=!0,t.store.set("share-seats-auth",a,{expires:900}),s.toast("邀请者支付成功后会通知您票务信息～"))})).catch((function(){}))}}}},o={key:"shareSeat",firstLoad:!0,selected:[],sharePath:"",canChangeAll:!1,canChange:!1,userId:"",token:"",status:i.SHARE,role:"",uniqueId:"",seqNo:"",showId:"",hotst:"",remainMillis:void 0,queryInterval:void 0,timeInterval:void 0,needGuestConfirm:!1,needConfrimSeats:[]},h={canChange:!1,canChangeAll:!1,guestSeats:[],modalShowCount:1,showModal:!1,canShare:!1,needGuestConfirm:!1,role:"",host:"",status:i.SHARE,remainTime:"",needConfrimSeats:[],guestModify:!1},d=t({},o,{data:t({},h),unLoad:function(e){var t=this;this.setData({canShare:!1}),clearInterval(this.queryInterval),clearInterval(this.timeInterval),Object.keys(o).forEach((function(e){t[e]=o[e]})),this.setData(h,(function(){e()}))},initAfterSeatShare:function(t,s){var i=this;if(!t)return this.setData({canShare:!1}),void(this.role&&this.unLoad());if(s||this.firstLoad){var o=this.page.options,h=o.seqNo,d=o.host,u=o.uniqueId;if(!s&&u&&d){var c=a.getUser(),l=c.userId,f=c.token;this.seqNo=Number(h),this.host=Number(d),this.uniqueId=Number(u),this.userId=l,this.token=f,this.incite_seat=this.host===this.userId?0:1,this.role=this.host===this.userId?"host":"guest",this.host===this.userId?e(this,n):e(this,r),this.handleFirstLoad();try{this.page.stats("view","b_movie_3ydby5wr_mv",{custom:{incite_seat:this.incite_seat,source:1}})}catch(t){}}else e(this,n),this.page.showShareModal=this.showShareModal.bind(this),this.page.hideShareModal=this.hideShareModal.bind(this),this.page.getSeatShareCard=this.getSeatShareCard.bind(this),this.page.alertCannotShare=this.alertCannotShare.bind(this),this.page.hideShareToast=this.hideShareToast.bind(this),this.setData({canShare:!a.get("forbidShowShare")&&!0,modalShowCount:a.store.get("seatShareModalCount")||0},(function(){i.page.stats("view","b_movie_ocqpqp9t_mv"),i.firstLoad=!1}))}},refreshChoosingInfo:function(){var e=this;this.queryInterval||(this.catchCount=0,this.requestChoosingInfo().then((function(t){t||(e.queryInterval=setInterval(e.requestChoosingInfo.bind(e),2e3),e.intervalTotalTime())})))},requestChoosingInfo:function(){var e=this,t=this.uniqueId,s=this.seqNo,i=this.token||a.getUser().token;return a.request().get("/seat/share/show.json").header({token:i}).query({seqNo:s,uniqueId:t,channelId:a.channelId}).host("api").ta().end().then((function(t){var s=t.body,a=s.success,i=s.data,n=i.shareResult;return n=!a||e.onGetNewChoosingInfo(i),e.catchCount=0,n})).catch((function(n){return 2001===a.getPropSafely("res.data.error.code",n)?e.handleTimeout():e.page.reportError({message:"刷新邀请选座数据失败",login:!!i,query:{seqNo:s,uniqueId:t},error:{message:n.message,stack:n.stack}}),e.firstLoad=!1,n.reported=!0,++e.catchCount>=3&&clearInterval(e.queryInterval),!0}))},intervalTotalTime:function(){var e=this,t=void 0;this.timeInterval=setInterval((function(){if(t){var s=Math.min(e.remainMillis,t-1e3);s<0?e.handleTimeout():(t=s,e.setData({remainTime:e.formatTime(s)}))}else t=e.remainMillis}),1e3)},requestPick:function(e){var t=this.token,s=this.uniqueId;return a.request().post("/seat/share/pick.json").header({token:t}).send({uniqueId:s,channelId:a.channelId,seatLocationVOs:e}).host("api").ta().end()},diffDeleted:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],s={};return t.forEach((function(e){var t=e.sectionId+"-"+e.rowId+"-"+e.columnId;s[t]=t})),e.filter((function(e){var t=e.sectionId+"-"+e.rowId+"-"+e.columnId;return!s.hasOwnProperty(t)}))},formatTime:function(e){var t=Math.round(e/1e3),s=t%60;return Math.floor(t/60)+":"+(1===s.toString().length?"0":"")+s},informFriends:function(e,t,s,n){var r=this,o=a.getUser().token;a.request().post("/seat/share/notify/pay.json").header({token:o}).send({orderId:e,uniqueId:t,channelId:a.channelId}).host("api").ta().end().then((function(e){e.body.success&&(r.status=i.PAID,r.setData({status:i.PAID}),r.deleteUniqueIdFromCache(s,n))})).catch((function(e){r.page.reportError(e),e.reported=!0}))},deleteUniqueIdFromCache:function(e,t){var s=e+"-"+t,i=a.store.get("shareSeatCache")||{};i[s]&&(delete i[s],a.store.set("shareSeatCache",i))},getExpireTime:function(){var e=new Date,t=23-e.getHours(),s=59-e.getMinutes();return 59-e.getSeconds()+3600*t+60*s},hideShareToast:function(){var e=this.getExpireTime();a.set("forbidShowShare",!0,{expires:e}),this.setData({canShare:!1})}});module.exports={SHARE_STATUS:i,ShareSeat:s.extends(d)}}();
},{isPage:false,isComponent:false,currentFile:'pages/cinemasub/tpl/_share-seat.js'});