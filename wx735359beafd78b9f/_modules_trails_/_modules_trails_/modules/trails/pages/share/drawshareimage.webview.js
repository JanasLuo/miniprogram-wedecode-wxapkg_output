$gwx18_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_41 || [];
function gz$gwx18_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_41_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_41=true;
var x=['./modules/trails/pages/share/drawshareimage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_41_1()
var a4XB=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var t5XB=_mz(z,'canvas',['canvasId',2,'style',1],[],e,s,gg)
_(a4XB,t5XB)
var e6XB=_mz(z,'canvas',['canvasId',4,'style',1],[],e,s,gg)
_(a4XB,e6XB)
_(r,a4XB)
var c1XB=_v()
_(r,c1XB)
if(_oz(z,6,e,s,gg)){c1XB.wxVkey=1
var b7XB=_n('view')
_rz(z,b7XB,'class',7,e,s,gg)
var o8XB=_n('view')
_rz(z,o8XB,'class',8,e,s,gg)
var x9XB=_n('image')
_rz(z,x9XB,'src',9,e,s,gg)
_(o8XB,x9XB)
var o0XB=_n('view')
var fAYB=_n('text')
var cBYB=_oz(z,10,e,s,gg)
_(fAYB,cBYB)
_(o0XB,fAYB)
_(o8XB,o0XB)
_(b7XB,o8XB)
_(c1XB,b7XB)
}
var o2XB=_v()
_(r,o2XB)
if(_oz(z,11,e,s,gg)){o2XB.wxVkey=1
var hCYB=_n('view')
_rz(z,hCYB,'class',12,e,s,gg)
var oDYB=_mz(z,'image',['bindtap',13,'class',1,'src',2,'style',3],[],e,s,gg)
_(hCYB,oDYB)
_(o2XB,hCYB)
}
var l3XB=_v()
_(r,l3XB)
if(_oz(z,17,e,s,gg)){l3XB.wxVkey=1
var cEYB=_n('view')
_rz(z,cEYB,'class',18,e,s,gg)
var oFYB=_v()
_(cEYB,oFYB)
if(_oz(z,19,e,s,gg)){oFYB.wxVkey=1
var aHYB=_n('view')
_rz(z,aHYB,'class',20,e,s,gg)
var tIYB=_v()
_(aHYB,tIYB)
var eJYB=function(oLYB,bKYB,xMYB,gg){
var fOYB=_n('view')
_rz(z,fOYB,'class',23,oLYB,bKYB,gg)
var cPYB=_mz(z,'image',['bindtap',24,'class',1,'data-picid',2,'mode',3,'src',4],[],oLYB,bKYB,gg)
_(fOYB,cPYB)
var hQYB=_mz(z,'view',['catchtap',29,'class',1,'data-picid',2],[],oLYB,bKYB,gg)
var oRYB=_v()
_(hQYB,oRYB)
if(_oz(z,32,oLYB,bKYB,gg)){oRYB.wxVkey=1
var oTYB=_n('image')
_rz(z,oTYB,'src',33,oLYB,bKYB,gg)
_(oRYB,oTYB)
}
var cSYB=_v()
_(hQYB,cSYB)
if(_oz(z,34,oLYB,bKYB,gg)){cSYB.wxVkey=1
var lUYB=_n('image')
_rz(z,lUYB,'src',35,oLYB,bKYB,gg)
_(cSYB,lUYB)
}
oRYB.wxXCkey=1
cSYB.wxXCkey=1
_(fOYB,hQYB)
_(xMYB,fOYB)
return xMYB
}
tIYB.wxXCkey=2
_2z(z,21,eJYB,e,s,gg,tIYB,'item','index','imgUrls')
_(oFYB,aHYB)
}
var lGYB=_v()
_(cEYB,lGYB)
if(_oz(z,36,e,s,gg)){lGYB.wxVkey=1
var aVYB=_n('view')
_rz(z,aVYB,'class',37,e,s,gg)
var tWYB=_n('view')
var eXYB=_n('image')
_rz(z,eXYB,'src',38,e,s,gg)
_(tWYB,eXYB)
var bYYB=_n('view')
var oZYB=_oz(z,39,e,s,gg)
_(bYYB,oZYB)
_(tWYB,bYYB)
_(aVYB,tWYB)
_(lGYB,aVYB)
}
var x1YB=_n('view')
_rz(z,x1YB,'class',40,e,s,gg)
var o2YB=_n('view')
_rz(z,o2YB,'class',41,e,s,gg)
var f3YB=_mz(z,'view',['bindtap',42,'class',1,'data-mode',2],[],e,s,gg)
var c4YB=_oz(z,45,e,s,gg)
_(f3YB,c4YB)
_(o2YB,f3YB)
var h5YB=_mz(z,'view',['bindtap',46,'class',1],[],e,s,gg)
var o6YB=_oz(z,48,e,s,gg)
_(h5YB,o6YB)
_(o2YB,h5YB)
_(x1YB,o2YB)
_(cEYB,x1YB)
oFYB.wxXCkey=1
lGYB.wxXCkey=1
_(l3XB,cEYB)
}
var c7YB=_n('modal')
_rz(z,c7YB,'id',49,e,s,gg)
_(r,c7YB)
var o8YB=_mz(z,'tms-auth-userinfo',['bind:auth-changed',50,'bind:showMask',1,'desc',2,'showUserInfoModal',3,'title',4],[],e,s,gg)
_(r,o8YB)
var l9YB=_mz(z,'userinfo-mask',['bind:confirmTap',55,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,l9YB)
c1XB.wxXCkey=1
o2XB.wxXCkey=1
l3XB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/share/drawshareimage.wxml'] = [$gwx18_XC_41, './modules/trails/pages/share/drawshareimage.wxml'];else __wxAppCode__['modules/trails/pages/share/drawshareimage.wxml'] = $gwx18_XC_41( './modules/trails/pages/share/drawshareimage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/trails/pages/share/drawshareimage.wxss'] = setCssToHead([[2,"./modules/trails/pages/photolib/photolib.wxss"],"body{display:block}\n.",[1],"loading-preimg{background:#fff;bottom:0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:0;margin-top:",[0,-188],";position:fixed;right:0;top:0;z-index:1000}\n.",[1],"loading-preimg wx-progress{left:10vw;position:absolute;top:45vh;width:80vw}\n.",[1],"loading-wrap{text-align:center}\n.",[1],"loading-wrap wx-image{height:",[0,188],";margin-bottom:",[0,40],";width:",[0,188],"}\n.",[1],"loading-wrap wx-text{color:#888;font-size:",[0,32],"}\n.",[1],"share-image{left:-900vw;position:absolute}\n.",[1],"share-image-show{background-color:#121111}\n.",[1],"share-image-produce{border:0;margin:0;padding:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/trails/pages/share/drawshareimage.wxss:1:6380)",{path:"./modules/trails/pages/share/drawshareimage.wxss"});
}