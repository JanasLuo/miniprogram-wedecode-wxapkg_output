$gwx1_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_34 || [];
function gz$gwx1_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'热门歌手'])
Z([3,'onReportPageTouch'])
Z([3,'home-content'])
Z([3,'top-type-list'])
Z([1,true])
Z(z[7])
Z([1,false])
Z([3,'flex-direction: row;'])
Z([[7],[3,'areaList']])
Z([3,'index'])
Z([3,'changeArea'])
Z([3,'top-type-item-wrap'])
Z([[6],[[7],[3,'item']],[3,'type_id']])
Z([a,[3,'top-type-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeAreaId']],[[6],[[7],[3,'item']],[3,'type_id']]],[1,'active'],[1,'']]])
Z([a,[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type_name']],[1,'全部地区']],[1,'全部'],[[6],[[7],[3,'item']],[3,'type_name']]],[3,' ']])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[9])
Z(z[10])
Z([[7],[3,'typeList']])
Z(z[12])
Z([3,'changeType'])
Z(z[14])
Z(z[15])
Z([a,z[16][1],[[2,'?:'],[[2,'==='],[[7],[3,'activeTypeId']],[[6],[[7],[3,'item']],[3,'type_id']]],[1,'active'],[1,'']]])
Z([a,z[17][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type_name']],[1,'全部歌手']],[1,'全部'],[[6],[[7],[3,'item']],[3,'type_name']]],z[17][1]])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'onSingerListScroll'])
Z([3,'hot-singer-list'])
Z([[7],[3,'singerListScrollTop']])
Z(z[7])
Z([3,'singer-item-wrapper'])
Z([[7],[3,'singers']])
Z(z[12])
Z([3,'goToSingerDetail'])
Z([3,'singer-item'])
Z([[6],[[7],[3,'item']],[3,'singerId']])
Z([3,'singer-pic'])
Z([[6],[[7],[3,'item']],[3,'singerPic']])
Z([3,'singer-name'])
Z([a,[[6],[[7],[3,'item']],[3,'singerName']]])
Z(z[9])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z([3,'getOrderedSongListVersion'])
Z(z[48])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_34=true;
var x=['./modules/aiquting/pages/ordersinger/ordersinger.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_34_1()
var l9Z=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,l9Z)
var a0Z=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var eB1=_mz(z,'scroll-view',['enableFlex',-1,'class',6,'enhanced',1,'scrollX',2,'showScrollbar',3,'style',4],[],e,s,gg)
var bC1=_v()
_(eB1,bC1)
var oD1=function(oF1,xE1,fG1,gg){
var hI1=_mz(z,'view',['catchtap',13,'class',1,'data-id',2],[],oF1,xE1,gg)
var oJ1=_n('view')
_rz(z,oJ1,'class',16,oF1,xE1,gg)
var cK1=_oz(z,17,oF1,xE1,gg)
_(oJ1,cK1)
_(hI1,oJ1)
_(fG1,hI1)
return fG1
}
bC1.wxXCkey=2
_2z(z,11,oD1,e,s,gg,bC1,'item','index','index')
_(a0Z,eB1)
var oL1=_mz(z,'scroll-view',['enableFlex',-1,'class',18,'enhanced',1,'scrollX',2,'showScrollbar',3,'style',4],[],e,s,gg)
var lM1=_v()
_(oL1,lM1)
var aN1=function(eP1,tO1,bQ1,gg){
var xS1=_mz(z,'view',['catchtap',25,'class',1,'data-id',2],[],eP1,tO1,gg)
var oT1=_n('view')
_rz(z,oT1,'class',28,eP1,tO1,gg)
var fU1=_oz(z,29,eP1,tO1,gg)
_(oT1,fU1)
_(xS1,oT1)
_(bQ1,xS1)
return bQ1
}
lM1.wxXCkey=2
_2z(z,23,aN1,e,s,gg,lM1,'item','index','index')
_(a0Z,oL1)
var tA1=_v()
_(a0Z,tA1)
if(_oz(z,30,e,s,gg)){tA1.wxVkey=1
var cV1=_mz(z,'scroll-view',['bindscroll',31,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var hW1=_n('view')
_rz(z,hW1,'class',35,e,s,gg)
var oX1=_v()
_(hW1,oX1)
var cY1=function(l11,oZ1,a21,gg){
var e41=_mz(z,'view',['catchtap',38,'class',1,'data-id',2],[],l11,oZ1,gg)
var b51=_mz(z,'image',['class',41,'src',1],[],l11,oZ1,gg)
_(e41,b51)
var o61=_n('view')
_rz(z,o61,'class',43,l11,oZ1,gg)
var x71=_oz(z,44,l11,oZ1,gg)
_(o61,x71)
_(e41,o61)
_(a21,e41)
return a21
}
oX1.wxXCkey=2
_2z(z,36,cY1,e,s,gg,oX1,'item','index','index')
_(cV1,hW1)
_(tA1,cV1)
}
var o81=_mz(z,'tms-overlay',['hideOnTap',45,'lockScroll',1,'show',2],[],e,s,gg)
var f91=_n('orderedbtn-tip')
_rz(z,f91,'orderedCount',48,e,s,gg)
_(o81,f91)
_(a0Z,o81)
tA1.wxXCkey=1
_(r,a0Z)
var c01=_n('orderlimitdialog')
_rz(z,c01,'bind:updateVersion',49,e,s,gg)
_(r,c01)
var hA2=_n('orderedbtn')
_rz(z,hA2,'orderedCount',50,e,s,gg)
_(r,hA2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxml'] = [$gwx1_XC_34, './modules/aiquting/pages/ordersinger/ordersinger.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxml'] = $gwx1_XC_34( './modules/aiquting/pages/ordersinger/ordersinger.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxss'] = setCssToHead(["body{background-color:#fff;-webkit-flex-direction:column;flex-direction:column;height:100%}\n.",[1],"home-content,body{display:-webkit-flex;display:flex}\n.",[1],"home-content{background-color:#fefdff;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;overflow:auto;padding-top:",[0,24],"}\n.",[1],"home-content .",[1],"top-type-list{background-color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,88],"}\n.",[1],"home-content .",[1],"top-type-list .",[1],"top-type-item-wrap{margin:0 ",[0,18]," 0 0}\n.",[1],"home-content .",[1],"top-type-list .",[1],"top-type-item{-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.06);border-radius:",[0,56],";box-sizing:border-box;color:#303030;display:-webkit-flex;display:flex;font-size:",[0,28],";height:",[0,64],";-webkit-justify-content:center;justify-content:center;min-width:2em;padding:0 ",[0,24],";text-align:center;vertical-align:middle;white-space:nowrap;width:",[0,120],"}\n.",[1],"home-content .",[1],"top-type-list .",[1],"top-type-item.",[1],"active{background-color:#7360ef;color:#fff}\n.",[1],"home-content .",[1],"top-type-list .",[1],"top-type-item-wrap:first-child{margin-left:",[0,40],"}\n.",[1],"home-content .",[1],"top-type-list .",[1],"top-type-item-wrap:last-child{padding-right:",[0,40],"}\n.",[1],"hot-singer-list{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;overflow:auto}\n.",[1],"hot-singer-list .",[1],"singer-item-wrapper{display:grid;grid-template-columns:25% 25% 25% 25%;margin:0 auto;padding:0 ",[0,18],"}\n.",[1],"hot-singer-list .",[1],"singer-item,.",[1],"hot-singer-list .",[1],"singer-item-wrapper{-webkit-align-content:center;align-content:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"hot-singer-list .",[1],"singer-item{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,28],";height:",[0,172],";line-height:",[0,28],";margin:",[0,36]," ",[0,22],";width:",[0,132],"}\n.",[1],"hot-singer-list .",[1],"singer-item .",[1],"singer-pic{border-radius:50%;height:",[0,132],";margin-bottom:",[0,12],";width:",[0,132],"}\n.",[1],"hot-singer-list .",[1],"singer-item .",[1],"singer-name{overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/aiquting/pages/ordersinger/ordersinger.wxss:1:106)",{path:"./modules/aiquting/pages/ordersinger/ordersinger.wxss"});
}