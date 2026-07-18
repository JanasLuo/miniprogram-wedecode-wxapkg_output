$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'barTitle']])
Z([3,'bbs-cnt'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'bbs']],[[7],[3,'seriescard']]])
Z([3,'bbs-series'])
Z([3,'series'])
Z([3,'handleNavSeries'])
Z([3,'series-img'])
Z([3,'bbs__image'])
Z([[6],[[7],[3,'seriescard']],[3,'seriesimg']])
Z([3,'series-name'])
Z([a,[[7],[3,'bbsname']]])
Z([3,'series-info'])
Z([a,[3,'帖子'],[[6],[[7],[3,'seriescard']],[3,'topicnum']],[3,'/车友'],[[6],[[7],[3,'seriescard']],[3,'carfriendnum']]])
Z([3,'price'])
Z([3,'price-item'])
Z([3,'p'])
Z([3,'d'])
Z([3,'车主成交价：'])
Z([3,'o'])
Z([a,[[6],[[7],[3,'seriescard']],[3,'formatprice']],[3,'万']])
Z(z[15])
Z([3,'厂商指导价：'])
Z([a,[[6],[[7],[3,'seriescard']],[3,'originprice']]])
Z(z[14])
Z([3,'toMinimumPrice'])
Z([3,'f'])
Z([[6],[[7],[3,'seriescard']],[3,'seriesid']])
Z([3,'b'])
Z([3,'查看最低成交价'])
Z([3,'switch-menu-wrap'])
Z([3,'index'])
Z([[7],[3,'switchs']])
Z([3,''])
Z([3,'switchmenus'])
Z([a,[3,'switch-menu '],[[2,'?:'],[[2,'=='],[[7],[3,'menucurrent']],[[7],[3,'index']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'hide']],[1,0]],[[7],[3,'type']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'hide']],[1,1]],[[7],[3,'type']]]])
Z([a,[[6],[[7],[3,'item']],[3,'text']],[3,' ']])
Z([[2,'||'],[[6],[[7],[3,'club']],[3,'isgeting']],[[2,'>'],[[6],[[6],[[7],[3,'club']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'bbs-items'])
Z([[6],[[7],[3,'club']],[3,'list']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'menucurrent',[[7],[3,'menucurrent']]]])
Z([3,'bbscard'])
Z([[2,'>='],[[6],[[6],[[7],[3,'club']],[3,'list']],[3,'length']],[1,10]])
Z([3,'arcloading'])
Z([[2,'!'],[[6],[[7],[3,'club']],[3,'isend']]])
Z([3,'https://www3.autoimg.cn/newsdfs/g30/M00/B4/F7/autohomecar__ChcCSV1Ta26ANgITAAAGPav_AFk386.gif'])
Z([3,' 正在加载中 '])
Z([3,' 已到底部，去看看其他内容 '])
Z([3,'no-con-tip-full'])
Z([3,'暂无帖子'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./view/bbs/list.wxml','tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var cXD=e_[x[0]].i
_ai(cXD,x[1],e_,x[0],1,1)
var hYD=_n('app-navigation')
_rz(z,hYD,'title',0,e,s,gg)
_(r,hYD)
var oZD=_n('view')
_rz(z,oZD,'class',1,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,2,e,s,gg)){c1D.wxVkey=1
var l3D=_n('view')
_rz(z,l3D,'class',3,e,s,gg)
var a4D=_n('view')
_rz(z,a4D,'class',4,e,s,gg)
var t5D=_mz(z,'view',['bind:tap',5,'class',1],[],e,s,gg)
var e6D=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(t5D,e6D)
_(a4D,t5D)
var b7D=_n('view')
var o8D=_n('view')
_rz(z,o8D,'class',9,e,s,gg)
var x9D=_oz(z,10,e,s,gg)
_(o8D,x9D)
_(b7D,o8D)
var o0D=_n('view')
_rz(z,o0D,'class',11,e,s,gg)
var fAE=_oz(z,12,e,s,gg)
_(o0D,fAE)
_(b7D,o0D)
_(a4D,b7D)
_(l3D,a4D)
var cBE=_n('view')
_rz(z,cBE,'class',13,e,s,gg)
var hCE=_n('view')
_rz(z,hCE,'class',14,e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',15,e,s,gg)
var cEE=_n('text')
_rz(z,cEE,'class',16,e,s,gg)
var oFE=_oz(z,17,e,s,gg)
_(cEE,oFE)
_(oDE,cEE)
var lGE=_n('text')
_rz(z,lGE,'class',18,e,s,gg)
var aHE=_oz(z,19,e,s,gg)
_(lGE,aHE)
_(oDE,lGE)
_(hCE,oDE)
var tIE=_n('view')
_rz(z,tIE,'class',20,e,s,gg)
var eJE=_n('text')
var bKE=_oz(z,21,e,s,gg)
_(eJE,bKE)
_(tIE,eJE)
var oLE=_n('text')
var xME=_oz(z,22,e,s,gg)
_(oLE,xME)
_(tIE,oLE)
_(hCE,tIE)
_(cBE,hCE)
var oNE=_n('view')
_rz(z,oNE,'class',23,e,s,gg)
var fOE=_mz(z,'view',['bindtap',24,'class',1,'data-seriesid',2],[],e,s,gg)
var cPE=_n('view')
_(fOE,cPE)
var hQE=_n('view')
_rz(z,hQE,'class',27,e,s,gg)
var oRE=_oz(z,28,e,s,gg)
_(hQE,oRE)
_(fOE,hQE)
_(oNE,fOE)
_(cBE,oNE)
_(l3D,cBE)
_(c1D,l3D)
}
var cSE=_n('view')
_rz(z,cSE,'class',29,e,s,gg)
var oTE=_v()
_(cSE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_mz(z,'view',['bindtap',33,'class',1,'data-current',2,'hidden',3],[],tWE,aVE,gg)
var x1E=_oz(z,37,tWE,aVE,gg)
_(oZE,x1E)
_(eXE,oZE)
return eXE
}
oTE.wxXCkey=2
_2z(z,31,lUE,e,s,gg,oTE,'item','index','')
_(oZD,cSE)
var o2D=_v()
_(oZD,o2D)
if(_oz(z,38,e,s,gg)){o2D.wxVkey=1
var o2E=_n('view')
_rz(z,o2E,'class',39,e,s,gg)
var c4E=_v()
_(o2E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_v()
_(o8E,a0E)
var tAF=_oz(z,42,c7E,o6E,gg)
var eBF=_gd(x[0],tAF,e_,d_)
if(eBF){
var bCF=_1z(z,41,c7E,o6E,gg) || {}
var cur_globalf=gg.f
a0E.wxXCkey=3
eBF(bCF,bCF,a0E,gg)
gg.f=cur_globalf
}
else _w(tAF,x[0],3,1292)
return o8E
}
c4E.wxXCkey=2
_2z(z,40,h5E,e,s,gg,c4E,'item','index','')
var f3E=_v()
_(o2E,f3E)
if(_oz(z,43,e,s,gg)){f3E.wxVkey=1
var oDF=_n('view')
_rz(z,oDF,'class',44,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,45,e,s,gg)){xEF.wxVkey=1
var oFF=_n('image')
_rz(z,oFF,'src',46,e,s,gg)
_(xEF,oFF)
var fGF=_oz(z,47,e,s,gg)
_(xEF,fGF)
}
else{xEF.wxVkey=2
var cHF=_oz(z,48,e,s,gg)
_(xEF,cHF)
}
xEF.wxXCkey=1
_(f3E,oDF)
}
f3E.wxXCkey=1
_(o2D,o2E)
}
else{o2D.wxVkey=2
var hIF=_n('view')
_rz(z,hIF,'class',49,e,s,gg)
var oJF=_oz(z,50,e,s,gg)
_(hIF,oJF)
_(o2D,hIF)
}
c1D.wxXCkey=1
o2D.wxXCkey=1
_(r,oZD)
cXD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/list.wxml'] = [$gwx3_XC_3, './view/bbs/list.wxml'];else __wxAppCode__['view/bbs/list.wxml'] = $gwx3_XC_3( './view/bbs/list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['view/bbs/list.wxss'] = setCssToHead(["body{background-color:#fff}\n.",[1],"bbs__image{display:block;height:100%;width:100%}\n.",[1],"bbs-series{background:#fff;background-color:#fff;border-radius:",[0,16],";box-shadow:0 ",[0,6]," ",[0,30]," 0 rgba(40,115,255,.2);box-sizing:border-box;margin:",[0,30]," auto;padding:",[0,20]," ",[0,30],";width:",[0,690],"}\n.",[1],"bbs-series .",[1],"series{-webkit-align-items:center;align-items:center;border-bottom:.5px solid #e6ebf5;display:-webkit-flex;display:flex;padding:",[0,10]," 0 ",[0,30],"}\n.",[1],"bbs-series .",[1],"series-img{border:.5px solid hsla(0,0%,59%,.23);border-radius:",[0,6],";height:",[0,80],";margin-right:",[0,30],";overflow:hidden;width:",[0,80],"}\n.",[1],"bbs-series .",[1],"series-name{color:#111e36;font-size:",[0,32],";line-height:",[0,40],"}\n.",[1],"bbs-series .",[1],"series-info{color:#7e8da6;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,10],"}\n.",[1],"bbs-series .",[1],"price{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,20]," 0 0}\n.",[1],"bbs-series .",[1],"price-item{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"bbs-series .",[1],"price-item .",[1],"p{color:#7e8da6;font-size:",[0,24],";line-height:",[0,44],"}\n.",[1],"bbs-series .",[1],"price-item .",[1],"d{color:#111e36}\n.",[1],"bbs-series .",[1],"price-item .",[1],"o{color:#f9712c;font-size:",[0,32],";font-weight:700}\n.",[1],"bbs-series .",[1],"price-item .",[1],"f{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"bbs-series .",[1],"price-item .",[1],"b{background:linear-gradient(90deg,#3cb8ff,#3473ff);border-radius:",[0,10],";color:#fff;font-size:",[0,26],";height:",[0,60],";-webkit-justify-content:center;justify-content:center;width:",[0,230],"}\n.",[1],"bbs-series .",[1],"price-item .",[1],"b,.",[1],"switch-menu-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"switch-menu-wrap{background-color:#fff;border-bottom:",[0,1]," solid #f1f3f6;width:100%}\n.",[1],"switch-menu{-webkit-align-items:center;align-items:center;color:#111e36;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,32],";height:",[0,88],";-webkit-justify-content:center;justify-content:center;position:relative;width:",[0,150],"}\n.",[1],"switch-menu.",[1],"active{color:#2873ff;font-size:",[0,40],";font-weight:600}\n.",[1],"switch-menu.",[1],"active::after{background-color:#3c78ff;bottom:0;content:\x22\x22;display:block;height:",[0,6],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,40],"}\n.",[1],"bbs-items{box-sizing:border-box;padding:0 ",[0,30],"}\n.",[1],"bbs-item{border-bottom:.5px solid #e6ebf5;color:#111e36;padding:",[0,30]," 0 ",[0,20],"}\n.",[1],"bbs__writer{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-bottom:",[0,30],"}\n.",[1],"bbs__head{border-radius:50%;display:inline-block;height:",[0,40],";overflow:hidden;width:",[0,40],"}\n.",[1],"bbs__name{font-size:",[0,24],";margin-left:",[0,20],"}\n.",[1],"bbs-title{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;font-size:",[0,34],";line-height:",[0,44],";margin-bottom:",[0,30],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"bbs-images{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;margin-bottom:",[0,30],"}\n.",[1],"bbs-images .",[1],"bbs-img{border-radius:",[0,6],";-webkit-flex:1;flex:1;height:",[0,168],";overflow:hidden;width:100%}\n.",[1],"bbs-images .",[1],"bbs-img+.",[1],"bbs-img{margin-left:",[0,8],"}\n.",[1],"bbs-message{-webkit-align-items:center;align-items:center;color:#7e8da6;font-size:",[0,24],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"bbs-message,.",[1],"bbs-msg{display:-webkit-flex;display:flex}\n.",[1],"bbs-blue{color:#3c7eff;margin-right:",[0,20],"}\n.",[1],"bbs-add{bottom:",[0,0],";position:fixed;right:",[0,0],"}\n.",[1],"bbs-add wx-image{height:",[0,132],";width:",[0,132],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./view/bbs/list.wxss:1:3462)",{path:"./view/bbs/list.wxss"});
}