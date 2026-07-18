$gwx17_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_43 || [];
function gz$gwx17_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'share-image'])
Z([3,'share-image-canvas'])
Z([a,[3,'width: '],[[7],[3,'canvasWidth']],[3,'px; height: '],[[7],[3,'canvasHeight']],[3,'px;']])
Z([3,'picture-cut-canvas'])
Z([3,'width: 620px; height: 348px;'])
Z([[2,'=='],[[7],[3,'mode']],[1,'progress']])
Z([3,'loading-preimg'])
Z([3,'loading-wrap'])
Z([3,'http://3gimg.qq.com/pcmap/tx_mycar/icon/book_loading.gif'])
Z([a,[3,'途迹图片生成 '],[[7],[3,'progress']],[3,'%']])
Z([[2,'=='],[[7],[3,'mode']],[1,'success']])
Z([3,'share-image-show'])
Z([3,'showActionSheet'])
Z([3,'share-image-produce'])
Z([[7],[3,'shareImageTempPath']])
Z([a,[3,'width:'],[[7],[3,'imgWidth']],[3,'px; height:'],[[7],[3,'imgHeight']],z[3][5]])
Z([[2,'=='],[[7],[3,'mode']],[1,'choose']])
Z([3,'picture-layer'])
Z([[2,'&&'],[[7],[3,'imgUrls']],[[6],[[7],[3,'imgUrls']],[3,'length']]])
Z([3,'piclist'])
Z([[7],[3,'imgUrls']])
Z([3,'imgUrls'])
Z([3,'img_item'])
Z([3,'navi'])
Z([3,'travel-img'])
Z([[6],[[7],[3,'item']],[3,'picid']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'imgTempFile']],[[6],[[7],[3,'item']],[3,'picid']]])
Z([3,'tapModifyOption'])
Z([a,[3,'modify-option '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]]],[[2,'>='],[[7],[3,'selectedCount']],[1,5]]],[1,'disable'],[1,'']]])
Z(z[26])
Z([[2,'!'],[[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]]])
Z([3,'https://static.img.tai.qq.com/mp/trails/book_nochecked.png'])
Z([[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]])
Z([3,'https://static.img.tai.qq.com/mp/trails/book_checked.png'])
Z([[2,'&&'],[[7],[3,'imgUrls']],[[2,'!'],[[6],[[7],[3,'imgUrls']],[3,'length']]]])
Z([3,'no-pic'])
Z([3,'https://static.img.tai.qq.com/mp/trails/book_nopic.png'])
Z([3,'暂无图片'])
Z([3,'bottom-panel'])
Z([3,'panel-container'])
Z([3,'changeMode'])
Z([3,'panel-btn'])
Z([3,'cancel'])
Z([3,'取消'])
Z([3,'confirmPictureSelected'])
Z(z[43])
Z([3,'确定'])
Z([3,'modal'])
Z([3,'onAuthChanged'])
Z([3,'showUserinfoMask'])
Z([3,'设置您的头像昵称，以生成分享图片'])
Z([[7],[3,'showUserInfoModal']])
Z([3,'生成分享图'])
Z([3,'handleConfirmtap'])
Z([3,'设置你的头像昵称，以生成分享图片'])
Z([3,'./images/interline.png'])
Z([3,'userMask'])
Z([3,'途迹'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_43=true;
var x=['./modules/trails/pages/share/drawshareimage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_43_1()
var f18B=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var c28B=_mz(z,'canvas',['canvasId',2,'style',1],[],e,s,gg)
_(f18B,c28B)
var h38B=_mz(z,'canvas',['canvasId',4,'style',1],[],e,s,gg)
_(f18B,h38B)
_(r,f18B)
var oX8B=_v()
_(r,oX8B)
if(_oz(z,6,e,s,gg)){oX8B.wxVkey=1
var o48B=_n('view')
_rz(z,o48B,'class',7,e,s,gg)
var c58B=_n('view')
_rz(z,c58B,'class',8,e,s,gg)
var o68B=_n('image')
_rz(z,o68B,'src',9,e,s,gg)
_(c58B,o68B)
var l78B=_n('view')
var a88B=_n('text')
var t98B=_oz(z,10,e,s,gg)
_(a88B,t98B)
_(l78B,a88B)
_(c58B,l78B)
_(o48B,c58B)
_(oX8B,o48B)
}
var xY8B=_v()
_(r,xY8B)
if(_oz(z,11,e,s,gg)){xY8B.wxVkey=1
var e08B=_n('view')
_rz(z,e08B,'class',12,e,s,gg)
var bA9B=_mz(z,'image',['bindtap',13,'class',1,'src',2,'style',3],[],e,s,gg)
_(e08B,bA9B)
_(xY8B,e08B)
}
var oZ8B=_v()
_(r,oZ8B)
if(_oz(z,17,e,s,gg)){oZ8B.wxVkey=1
var oB9B=_n('view')
_rz(z,oB9B,'class',18,e,s,gg)
var xC9B=_v()
_(oB9B,xC9B)
if(_oz(z,19,e,s,gg)){xC9B.wxVkey=1
var fE9B=_n('view')
_rz(z,fE9B,'class',20,e,s,gg)
var cF9B=_v()
_(fE9B,cF9B)
var hG9B=function(cI9B,oH9B,oJ9B,gg){
var aL9B=_n('view')
_rz(z,aL9B,'class',23,cI9B,oH9B,gg)
var tM9B=_mz(z,'image',['bindtap',24,'class',1,'data-picid',2,'mode',3,'src',4],[],cI9B,oH9B,gg)
_(aL9B,tM9B)
var eN9B=_mz(z,'view',['catchtap',29,'class',1,'data-picid',2],[],cI9B,oH9B,gg)
var bO9B=_v()
_(eN9B,bO9B)
if(_oz(z,32,cI9B,oH9B,gg)){bO9B.wxVkey=1
var xQ9B=_n('image')
_rz(z,xQ9B,'src',33,cI9B,oH9B,gg)
_(bO9B,xQ9B)
}
var oP9B=_v()
_(eN9B,oP9B)
if(_oz(z,34,cI9B,oH9B,gg)){oP9B.wxVkey=1
var oR9B=_n('image')
_rz(z,oR9B,'src',35,cI9B,oH9B,gg)
_(oP9B,oR9B)
}
bO9B.wxXCkey=1
oP9B.wxXCkey=1
_(aL9B,eN9B)
_(oJ9B,aL9B)
return oJ9B
}
cF9B.wxXCkey=2
_2z(z,21,hG9B,e,s,gg,cF9B,'item','index','imgUrls')
_(xC9B,fE9B)
}
var oD9B=_v()
_(oB9B,oD9B)
if(_oz(z,36,e,s,gg)){oD9B.wxVkey=1
var fS9B=_n('view')
_rz(z,fS9B,'class',37,e,s,gg)
var cT9B=_n('view')
var hU9B=_n('image')
_rz(z,hU9B,'src',38,e,s,gg)
_(cT9B,hU9B)
var oV9B=_n('view')
var cW9B=_oz(z,39,e,s,gg)
_(oV9B,cW9B)
_(cT9B,oV9B)
_(fS9B,cT9B)
_(oD9B,fS9B)
}
var oX9B=_n('view')
_rz(z,oX9B,'class',40,e,s,gg)
var lY9B=_n('view')
_rz(z,lY9B,'class',41,e,s,gg)
var aZ9B=_mz(z,'view',['bindtap',42,'class',1,'data-mode',2],[],e,s,gg)
var t19B=_oz(z,45,e,s,gg)
_(aZ9B,t19B)
_(lY9B,aZ9B)
var e29B=_mz(z,'view',['bindtap',46,'class',1],[],e,s,gg)
var b39B=_oz(z,48,e,s,gg)
_(e29B,b39B)
_(lY9B,e29B)
_(oX9B,lY9B)
_(oB9B,oX9B)
xC9B.wxXCkey=1
oD9B.wxXCkey=1
_(oZ8B,oB9B)
}
var o49B=_n('modal')
_rz(z,o49B,'id',49,e,s,gg)
_(r,o49B)
var x59B=_mz(z,'tms-auth-userinfo',['bind:auth-changed',50,'bind:showMask',1,'desc',2,'showUserInfoModal',3,'title',4],[],e,s,gg)
_(r,x59B)
var o69B=_mz(z,'userinfo-mask',['bind:confirmTap',55,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,o69B)
oX8B.wxXCkey=1
xY8B.wxXCkey=1
oZ8B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_43";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/share/drawshareimage.wxml'] = [$gwx17_XC_43, './modules/trails/pages/share/drawshareimage.wxml'];else __wxAppCode__['modules/trails/pages/share/drawshareimage.wxml'] = $gwx17_XC_43( './modules/trails/pages/share/drawshareimage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/trails/pages/share/drawshareimage.wxss'] = setCssToHead([[2,"./modules/trails/pages/photolib/photolib.wxss"],"body{display:block}\n.",[1],"loading-preimg{background:#fff;bottom:0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:0;margin-top:",[0,-188],";position:fixed;right:0;top:0;z-index:1000}\n.",[1],"loading-preimg wx-progress{left:10vw;position:absolute;top:45vh;width:80vw}\n.",[1],"loading-wrap{text-align:center}\n.",[1],"loading-wrap wx-image{height:",[0,188],";margin-bottom:",[0,40],";width:",[0,188],"}\n.",[1],"loading-wrap wx-text{color:#888;font-size:",[0,32],"}\n.",[1],"share-image{left:-900vw;position:absolute}\n.",[1],"share-image-show{background-color:#121111}\n.",[1],"share-image-produce{border:0;margin:0;padding:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/trails/pages/share/drawshareimage.wxss:1:6380)",{path:"./modules/trails/pages/share/drawshareimage.wxss"});
}