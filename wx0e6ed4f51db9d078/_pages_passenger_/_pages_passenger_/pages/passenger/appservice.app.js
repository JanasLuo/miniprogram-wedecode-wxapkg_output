/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx10();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/passenger/passengerUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e={store:{},identityCodeValid:function(e){wx.j("HmV");var t=!0;if(e&&/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[012])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i.test(e))if({11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",91:"国外 "}[e.substr(0,2)]){if(18==e.length){e=e.split("");for(var n=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],i=[1,0,"X",9,8,7,6,5,4,3,2],r=0,o=0;o<17;o++)r+=e[o]*n[o];i[r%11]!=e[17]&&(t=!1)}}else t=!1;else t=!1;return t},getBirthday:function(e){if(wx.j("sIk"),18==e.length){var t=e.slice(6,14);e.slice(-2,-1);return[t.slice(0,4),t.slice(4,6),t.slice(-2)].join("-")}t=e.slice(6,12),e.slice(-1);return["19"+t.slice(0,2),t.slice(2,4),t.slice(-2)].join("-")},getGender:function(e){wx.j("fwv");18==e.length?e.slice(6,14):e.slice(6,12);return(18==e.length?e.slice(-2,-1):e.slice(-1))%2==0?"F":"M"},formatDate:function(e){wx.j("86Z");var t="";if(""!=e){var n=new Date(e.replace(/-/g,"/")),i=n?n.getMonth()+1:void 0;i=i<10?"0"+i:i,e=(e=n?n.getDate():void 0)<10?"0"+e:e,t=n.getFullYear()+"-"+i+"-"+e,"1-01-01"==n&&(t="")}return t},modalWarnShow:function(e,t,n){wx.j("Y0R");var i=n||"确定";e.showModal({title:"提示",content:t,confirmText:i,showCancel:!1,success:function(e){wx.j("JlE"),e.confirm}})},getPassengerStorage:function(t,n,i){wx.j("vYT");try{i=null==i?864e5:i*=36e5}catch(e){}var r=e.store[n];if(r){if(+new Date-r.d>i)return e.store[n]={v:null,d:null},null;try{return JSON.parse(r.v).items.length>=10?1:null}catch(e){}}return null},setPassengerStorage:function(t,n,i){wx.j("XDK");var r=new Date;r.setTime(r.getTime()+864e5);try{i=JSON.stringify(i)}catch(e){}e.store[n]={v:i,d:+new Date}},showLoading:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("bZ8");var n=t.mask,i=void 0!==n&&n,r=t.duration,o=void 0===r?1e4:r;e.showToast({title:"加载中...",icon:"loading",duration:o,mask:i})},hideLoading:function(e){wx.j("MLC"),e.hideToast()},extendObj:function(e,t){wx.j("AVL");try{for(var n in t)e[n]=t[n]}catch(e){}return e}};module.exports=e;
},{isPage:false,isComponent:false,currentFile:'pages/passenger/passengerUtils.js'});