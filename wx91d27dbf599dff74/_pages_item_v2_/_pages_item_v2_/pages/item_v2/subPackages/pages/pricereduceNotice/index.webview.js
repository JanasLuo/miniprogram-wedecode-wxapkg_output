$gwx24_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_12 || [];
function gz$gwx24_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pricereduce-container'])
Z([3,'pricereduce-container-header'])
Z([3,'pricereduce-container-header-block'])
Z([3,'pricereduce-container-header-block_label'])
Z([3,'默认以当前价订阅，可手动修改价格'])
Z([3,'pricereduce-container-header-block_inputgroup'])
Z([3,'onInputPriceChange'])
Z([3,'pricereduce-container-header-block_inputgroup_input'])
Z([3,'14'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'originalPrice']],[1,0]],[[2,'+'],[[7],[3,'originalPrice']],[1,'（当前京东价）']],[1,'']])
Z([3,'color: #ccc;'])
Z([3,'digit'])
Z([[7],[3,'price']])
Z([3,'clearInputPrice'])
Z([3,'pricereduce-container-header-block_inputgroup_close'])
Z([3,'pricereduce-container-header-block_inputgroup_alertshow'])
Z([a,[[7],[3,'alertTxt']]])
Z([3,'pricereduce-container-middle'])
Z([3,'商品在90天内一旦低于订阅的价格，可通过小程序服务通知接收降价提醒'])
Z([[7],[3,'showAutoBuy']])
Z([3,'pricereduce-container-form'])
Z([3,'pricereduce-container-form-top'])
Z([3,'pricereduce-container-form-top_title'])
Z([3,'降价自动下单'])
Z([3,'toggleAutoBuy'])
Z([a,[3,'pricereduce-container-form-top_switch '],[[2,'?:'],[[2,'!'],[[7],[3,'autoBuy']]],[1,''],[1,'active']]])
Z([[7],[3,'autoBuy']])
Z([3,'onFormchange'])
Z([3,'onSelectedvalidatekeyChange'])
Z([3,'pricereduce'])
Z([3,'pricereduce-container-footer'])
Z(z[19])
Z([3,'pricereduce-container-footer_tip'])
Z([a,[[7],[3,'autoBuyTip']]])
Z(z[26])
Z([3,'autoBuyClick'])
Z([a,[3,'pricereduce-container-footer_buybtn '],[[2,'?:'],[[2,'!'],[[2,'&&'],[[7],[3,'validate']],[[7],[3,'validatePrice']]]],[1,'disabled'],[1,'']]])
Z([a,[[7],[3,'reduceBtnTxt']],[3,'自动下单']])
Z([3,'noticeMeClick'])
Z([a,z[36][1],[[2,'?:'],[[2,'!'],[[7],[3,'validatePrice']]],[1,'disabled'],[1,'']]])
Z([a,z[37][1],[3,'提醒我']])
Z([[7],[3,'showNoticeDialog']])
Z([3,'onCloseMod'])
Z([[7],[3,'noticeDialogTitle']])
Z([[7],[3,'subsGuider']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'dialog']],[3,'show']])
Z([3,'onDialogCancel'])
Z([3,'onDialogConfirm'])
Z([[7],[3,'dialog']])
Z([3,'wq-dialog'])
Z(z[51])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_12=true;
var x=['./pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_12_1()
var h7Q=e_[x[0]].i
var o0Q=_n('view')
_rz(z,o0Q,'class',0,e,s,gg)
var aBR=_n('view')
_rz(z,aBR,'class',1,e,s,gg)
var tCR=_n('view')
_rz(z,tCR,'class',2,e,s,gg)
var eDR=_n('view')
_rz(z,eDR,'class',3,e,s,gg)
var bER=_oz(z,4,e,s,gg)
_(eDR,bER)
_(tCR,eDR)
var oFR=_n('view')
_rz(z,oFR,'class',5,e,s,gg)
var xGR=_mz(z,'input',['bindinput',6,'class',1,'maxlength',2,'placeholder',3,'placeholderStyle',4,'type',5,'value',6],[],e,s,gg)
_(oFR,xGR)
var oHR=_mz(z,'view',['bind:tap',13,'class',1],[],e,s,gg)
_(oFR,oHR)
var fIR=_n('view')
_rz(z,fIR,'class',15,e,s,gg)
var cJR=_oz(z,16,e,s,gg)
_(fIR,cJR)
_(oFR,fIR)
_(tCR,oFR)
_(aBR,tCR)
_(o0Q,aBR)
var hKR=_n('view')
_rz(z,hKR,'class',17,e,s,gg)
var oLR=_oz(z,18,e,s,gg)
_(hKR,oLR)
_(o0Q,hKR)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,19,e,s,gg)){lAR.wxVkey=1
var cMR=_n('view')
_rz(z,cMR,'class',20,e,s,gg)
var oNR=_n('view')
_rz(z,oNR,'class',21,e,s,gg)
var lOR=_n('view')
_rz(z,lOR,'class',22,e,s,gg)
var aPR=_oz(z,23,e,s,gg)
_(lOR,aPR)
_(oNR,lOR)
var tQR=_mz(z,'view',['bind:tap',24,'class',1],[],e,s,gg)
var eRR=_n('view')
_(tQR,eRR)
_(oNR,tQR)
_(cMR,oNR)
var bSR=_mz(z,'notice-form',['autoBuy',26,'bind:formchange',1,'bind:selectedvalidatekeyChange',2,'flag',3],[],e,s,gg)
_(cMR,bSR)
_(lAR,cMR)
}
var oTR=_n('view')
_rz(z,oTR,'class',30,e,s,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,31,e,s,gg)){xUR.wxVkey=1
var fWR=_n('view')
_rz(z,fWR,'class',32,e,s,gg)
var cXR=_oz(z,33,e,s,gg)
_(fWR,cXR)
_(xUR,fWR)
}
var oVR=_v()
_(oTR,oVR)
if(_oz(z,34,e,s,gg)){oVR.wxVkey=1
var hYR=_mz(z,'view',['bind:tap',35,'class',1],[],e,s,gg)
var oZR=_oz(z,37,e,s,gg)
_(hYR,oZR)
_(oVR,hYR)
}
else{oVR.wxVkey=2
var c1R=_mz(z,'view',['bind:tap',38,'class',1],[],e,s,gg)
var o2R=_oz(z,40,e,s,gg)
_(c1R,o2R)
_(oVR,c1R)
}
xUR.wxXCkey=1
oVR.wxXCkey=1
_(o0Q,oTR)
lAR.wxXCkey=1
lAR.wxXCkey=3
_(r,o0Q)
var o8Q=_v()
_(r,o8Q)
if(_oz(z,41,e,s,gg)){o8Q.wxVkey=1
var l3R=_mz(z,'notice-dialog',['bind:closeMod',42,'title',1],[],e,s,gg)
_(o8Q,l3R)
}
var a4R=_n('subscribe-guider')
_rz(z,a4R,'props',44,e,s,gg)
_(r,a4R)
_ai(h7Q,x[1],e_,x[0],40,2)
var t5R=_v()
_(r,t5R)
var e6R=_oz(z,46,e,s,gg)
var b7R=_gd(x[0],e6R,e_,d_)
if(b7R){
var o8R=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
t5R.wxXCkey=3
b7R(o8R,o8R,t5R,gg)
gg.f=cur_globalf
}
else _w(e6R,x[0],41,14)
var c9Q=_v()
_(r,c9Q)
if(_oz(z,47,e,s,gg)){c9Q.wxVkey=1
var x9R=_mz(z,'Wq-dialog',['bind:cancel',48,'bind:confirm',1,'dialogOpt',2,'id',3,'ref',4],[],e,s,gg)
_(c9Q,x9R)
}
var o0R=_n('privacy-popup')
_(r,o0R)
o8Q.wxXCkey=1
o8Q.wxXCkey=3
c9Q.wxXCkey=1
c9Q.wxXCkey=3
h7Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml'] = [$gwx24_XC_12, './pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml'] = $gwx24_XC_12( './pages/item_v2/subPackages/pages/pricereduceNotice/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/item_v2/subPackages/pages/pricereduceNotice/index.wxss'] = setCssToHead(["body:before{border-bottom:none!important}\n.",[1],"pricereduce-container{background:#f7f7f7}\n.",[1],"pricereduce-container-header{background:#fff;padding:",[0,24]," ",[0,20],";text-align:left;font-size:",[0,24],";color:#999}\n.",[1],"pricereduce-container-header-block_label{margin-bottom:",[0,14],"}\n.",[1],"pricereduce-container-header-block_inputgroup{position:relative}\n.",[1],"pricereduce-container-header-block_inputgroup_input{position:relative;background:#f7f7f7;border-radius:",[0,8],";height:",[0,88],";font-size:",[0,28],";color:#333;padding-left:",[0,40],";padding-right:",[0,70],"}\n.",[1],"pricereduce-container-header-block_inputgroup_input:before{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);left:",[0,20],";content:\x22¥\x22}\n.",[1],"pricereduce-container-header-block_inputgroup_close{width:",[0,30],";height:",[0,30],";border-radius:50%;background:#b2b2b2;position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);right:",[0,20],";background:url(https://img12.360buyimg.com/img/jfs/t1/103085/19/9306/822/5e0dd009E099f2d05/d1b89582296f47f2.png) no-repeat;background-size:100%}\n.",[1],"pricereduce-container-header-block_inputgroup_alertshow{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);right:",[0,60],";font-size:",[0,20],";color:#e93b3d;max-width:8em;overflow:hidden;white-space:nowrap}\n.",[1],"pricereduce-container-middle{padding:",[0,24]," ",[0,20],";font-size:",[0,24],";color:#999}\n.",[1],"pricereduce-container-form{background:#fff;padding-left:",[0,20],"}\n.",[1],"pricereduce-container-form-top{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;height:",[0,92],";padding-right:",[0,20],"}\n.",[1],"pricereduce-container-form-top_title{font-size:",[0,32],";color:#333}\n.",[1],"pricereduce-container-form-top_switch{position:relative;background:#ccc;border:",[0,2]," solid #e5e5e5;border-radius:",[0,30],";width:",[0,120],";height:",[0,60],"}\n.",[1],"pricereduce-container-form-top_switch wx-view{position:absolute;background:#fff;width:",[0,60],";height:",[0,60],";border-radius:50%;box-shadow:0 0 ",[0,4]," 0 rgba(0,0,0,.2),0 ",[0,4]," ",[0,23]," 0 rgba(0,0,0,.08),",[0,-2]," ",[0,4]," ",[0,4]," 0 rgba(0,0,0,.1);top:0;left:0}\n.",[1],"pricereduce-container-form-top_switch.",[1],"active{background-color:#e93b3d}\n.",[1],"pricereduce-container-form-top_switch.",[1],"active wx-view{right:",[0,-1],";left:auto}\n.",[1],"pricereduce-container-footer{padding-left:",[0,20],";padding-bottom:",[0,50],"}\n.",[1],"pricereduce-container-footer_tip{padding:",[0,24]," 0;font-size:",[0,24],";color:#999;width:",[0,710],"}\n.",[1],"pricereduce-container-footer_buybtn{background:#e93b3d;border-radius:",[0,8],";color:#fff;width:",[0,710],";height:",[0,92],";line-height:",[0,92],";text-align:center;font-size:",[0,32],"}\n.",[1],"pricereduce-container-footer_buybtn.",[1],"disabled{color:#999;background-color:#d7d7d7}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/item_v2/subPackages/pages/pricereduceNotice/index.wxss:1:2190)",{path:"./pages/item_v2/subPackages/pages/pricereduceNotice/index.wxss"});
}