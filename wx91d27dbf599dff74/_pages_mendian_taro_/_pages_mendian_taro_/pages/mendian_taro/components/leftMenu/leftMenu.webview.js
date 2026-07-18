$gwx23_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_22 || [];
function gz$gwx23_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([3,'toupper'])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'menu'])
Z([[7],[3,'tabScrollTop']])
Z([[7],[3,'scrollEnable']])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'listHeight']],[[2,'+'],[[7],[3,'listHeight']],[1,'px']],[1,'100%']],[3,';']])
Z([[7],[3,'categoryList']])
Z([3,'cateId'])
Z([3,'onLeftMenuTap'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'current']]],[1,'actived'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,1]],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,2]]])
Z([a,[3,'icon '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,2]],[1,'icon-zj'],[1,'']],[3,'  '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'cateType']],[1,1]],[1,'icon-cx'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'cateName']],[3,'\n  ']])
Z([a,[3,'item last-child '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonx'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_22=true;
var x=['./pages/mendian_taro/components/leftMenu/leftMenu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_22_1()
var oZR=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscroll',0,'bindscrolltoupper',1,'bindtouchend',1,'bindtouchstart',2,'class',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var c1R=_v()
_(oZR,c1R)
var o2R=function(a4R,l3R,t5R,gg){
var b7R=_mz(z,'view',['catchtap',10,'class',1,'data-index',2,'data-item',3],[],a4R,l3R,gg)
var o8R=_v()
_(b7R,o8R)
if(_oz(z,14,a4R,l3R,gg)){o8R.wxVkey=1
var x9R=_n('view')
_rz(z,x9R,'class',15,a4R,l3R,gg)
_(o8R,x9R)
}
var o0R=_oz(z,16,a4R,l3R,gg)
_(b7R,o0R)
o8R.wxXCkey=1
_(t5R,b7R)
return t5R
}
c1R.wxXCkey=2
_2z(z,8,o2R,e,s,gg,c1R,'item','index','cateId')
var fAS=_n('view')
_rz(z,fAS,'class',17,e,s,gg)
_(oZR,fAS)
_(r,oZR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxml'] = [$gwx23_XC_22, './pages/mendian_taro/components/leftMenu/leftMenu.wxml'];else __wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxml'] = $gwx23_XC_22( './pages/mendian_taro/components/leftMenu/leftMenu.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/mendian_taro/components/leftMenu/leftMenu.wxss'] = setCssToHead([".",[1],"menu{width:",[0,168],";height:100%;background-color:#f2f2f2}\n.",[1],"menu .",[1],"item{width:100%;height:auto;padding:",[0,28],";box-sizing:border-box;font-size:",[0,26],";line-height:",[0,30],";color:#525252;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"menu .",[1],"item .",[1],"icon{width:",[0,32],";height:",[0,32],";margin-right:",[0,20],";-webkit-flex:none;flex:none}\n.",[1],"menu .",[1],"item .",[1],"icon-zj{height:",[0,36],";background:url(//img12.360buyimg.com/img/s32x36_jfs/t1/126162/16/12887/656/5f642c29Ebce815e4/2fea7cc3c3263f28.png) no-repeat;background-size:100% 100%}\n.",[1],"menu .",[1],"item .",[1],"icon-cx{background:url(//img12.360buyimg.com/img/s32x32_jfs/t1/141121/6/8726/603/5f642c29E0848f7e8/f3d7c7a092b66f4a.png) no-repeat;background-size:100% 100%}\n.",[1],"menu .",[1],"last-child{height:",[0,180],"}\n.",[1],"menu .",[1],"iphonx{height:",[0,240],"}\n.",[1],"menu .",[1],"actived{background-color:#fff;color:#262626;font-weight:700}\n",],undefined,{path:"./pages/mendian_taro/components/leftMenu/leftMenu.wxss"});
}