var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pMain/components/lc-banner/lc-banner.json'] = {"component":true,"usingComponents":{"welcome-lc-swiper":"/pMain/components/lc-swiper/lc-swiper"}};
		__wxAppCode__['pMain/components/lc-header/lc-header.json'] = {"usingComponents":{},"component":true};
		__wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-scan/lc-scan.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-slogan/lc-slogan.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pMain/components/lc-swiper/lc-swiper.json'] = {"usingComponents":{},"component":true};
		__wxAppCode__['pMain/result/result.json'] = {"navigationBarTitleText":"","navigationBarBackgroundColor":"#F7F7F7","usingComponents":{"lc-half-screen-ad":"/components/lc-half-screen-ad/lc-half-screen-ad"}};
		__wxAppCode__['pMain/welcome/welcome.json'] = {"navigationBarTitleText":"扫呗支付","navigationStyle":"custom","usingComponents":{"welcome-lc-header":"/pMain/components/lc-header/lc-header","welcome-lc-banner":"/pMain/components/lc-banner/lc-banner","welcome-lc-member-entrance":"/pMain/components/lc-member-entrance/lc-member-entrance","welcome-lc-scan":"/pMain/components/lc-scan/lc-scan","welcome-lc-recruit-link":"/pMain/components/lc-recruit-link/lc-recruit-link","welcome-lc-slogan":"/pMain/components/lc-slogan/lc-slogan"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pMain/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/common/vendor"],{"3ba8":function(e,a,t){Object.defineProperty(a,"__esModule",{value:!0}),a.$taikaQuery=a.$queryBanners=a.$queryUser=a.$getMemberReceiveQuantity=void 0;var r=t("65a9");a.$getMemberReceiveQuantity=function(e){return r.$mkt.request({url:"/taika/pay/getMemberReceiveQuantity",method:"POST",data:e,showLoading:!0})};a.$queryUser=function(e){return r.$zengzhi.request({url:"/taika/banner/queryUser",method:"POST",data:e,showLoading:!1})};a.$queryBanners=function(e){return r.$zengzhi.request({url:"/taika/banner/list",method:"POST",data:e,showLoading:!1})};a.$taikaQuery=function(e){return r.$pay.request({url:"/wappay/100/pay/taikaQuery",method:"POST",data:e,showLoading:!0,customLoading:!0})}}}]);
},{isPage:false,isComponent:false,currentFile:'pMain/common/vendor.js'});$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'none'])
Z([3,'__l'])
Z([3,'__e'])
Z(z[2])
Z([3,'0'])
Z([3,'data-v-909113d0'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'onClick']]]]]]]],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'swipeChange']]]]]]]]])
Z([3,'800'])
Z([3,'280'])
Z([[7],[3,'swipers']])
Z([3,'b0061e94-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./pMain/components/lc-banner/lc-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=_mz(z,'welcome-lc-swiper',['bgColor',0,'bind:__l',1,'bind:change',1,'bind:click',2,'borderRadius',3,'class',4,'data-event-opts',5,'duration',6,'height',7,'list',8,'vueId',9],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-banner/lc-banner.wxml'] = [$gwx1_XC_0, './pMain/components/lc-banner/lc-banner.wxml'];else __wxAppCode__['pMain/components/lc-banner/lc-banner.wxml'] = $gwx1_XC_0( './pMain/components/lc-banner/lc-banner.wxml' );
	;__wxRoute = "pMain/components/lc-banner/lc-banner";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-banner/lc-banner.js";define("pMain/components/lc-banner/lc-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-banner/lc-banner"],{"16d9":function(n,e,r){r.d(e,"b",(function(){return a})),r.d(e,"c",(function(){return o})),r.d(e,"a",(function(){return t}));var t={welcomeLcSwiper:function(){return r.e("pMain/components/lc-swiper/lc-swiper").then(r.bind(null,"45c8"))}},a=function(){this.$createElement;this._self._c},o=[]},"178a":function(n,e,r){r.r(e);var t=r("8241"),a=r.n(t);for(var o in t)["default"].indexOf(o)<0&&function(n){r.d(e,n,(function(){return t[n]}))}(o);e.default=a.a},"5bc4":function(n,e,r){var t=r("fbd1");r.n(t).a},8241:function(n,e,r){(function(n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var t=function(n){return n&&n.__esModule?n:{default:n}}(r("a34a")),a=r("2f62"),o=r("3ba8"),c=r("fa7d");function i(n,e,r,t,a,o,c){try{var i=n[o](c),u=i.value}catch(n){return void r(n)}i.done?e(u):Promise.resolve(u).then(t,a)}function u(n,e){var r=Object.keys(n);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(n);e&&(t=t.filter((function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),r.push.apply(r,t)}return r}function s(n){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?u(Object(r),!0).forEach((function(e){l(n,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(r)):u(Object(r)).forEach((function(e){Object.defineProperty(n,e,Object.getOwnPropertyDescriptor(r,e))}))}return n}function l(n,e,r){return e in n?Object.defineProperty(n,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):n[e]=r,n}var f={name:"lc-banner",data:function(){return{banners:[]}},props:{},computed:s(s({},(0,a.mapState)(["globalParams","merchantInfo"])),{},{swipers:function(){return this.banners.map((function(n){return s(s({},n),{},{image:n.bannerImgUrl||""})}))}}),methods:{onClick:function(e){var r=this.swipers[e],t=r.bannerType,a=r.wxMiniUrl,o=r.miniChannel,i=r.wxMiniAppid,u=r.htmlUrl;switch(t){case 1:(0,c.navigateToMp)({appid:i,ad_path:a,extra_data:o}),(0,c.reportEvent)("click_home_banner");break;case 2:n.navigateTo({url:"/pH5/h5/h5?url=".concat(encodeURIComponent(u))}),(0,c.reportEvent)("click_home_banner")}},swipeChange:function(n){this.banners[n]&&this.$emit("getCurrentImg",this.banners[n].bannerImgBackUrl,300)},queryBanners:function(){var n=this;return function(n){return function(){var e=this,r=arguments;return new Promise((function(t,a){var o=n.apply(e,r);function c(n){i(o,t,a,c,u,"next",n)}function u(n){i(o,t,a,c,u,"throw",n)}c(void 0)}))}}(t.default.mark((function e(){var r,a;return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,o.$queryBanners)((0,c.getCommonParams)({mini_code:n.globalParams.xcxCode,open_id:n.merchantInfo.mini_openid}));case 3:if(r=e.sent,"01"===(a=r.data).return_code&&"01"===a.result_code){e.next=7;break}return e.abrupt("return");case 7:if(n.banners=a.data.taikaBannerConfigs,n.$emit("bannersLen",n.banners.length),n.banners.length){e.next=11;break}return e.abrupt("return");case 11:n.$emit("getCurrentImg",n.banners[0].bannerImgBackUrl,0),e.next=17;break;case 14:throw e.prev=14,e.t0=e.catch(0),new Error("queryBanners failed:".concat(JSON.stringify(e.t0)));case 17:case"end":return e.stop()}}),e,null,[[0,14]])})))()}},mounted:function(){this.queryBanners()}};e.default=f}).call(this,r("543d").default)},f30a:function(n,e,r){r.r(e);var t=r("16d9"),a=r("178a");for(var o in a)["default"].indexOf(o)<0&&function(n){r.d(e,n,(function(){return a[n]}))}(o);r("5bc4");var c=r("f0c5"),i=Object(c.a)(a.default,t.b,t.c,!1,null,"909113d0",null,!1,t.a,void 0);e.default=i.exports},fbd1:function(n,e,r){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-banner/lc-banner-create-component",{"pMain/components/lc-banner/lc-banner-create-component":function(n,e,r){r("543d").createComponent(r("f30a"))}},[["pMain/components/lc-banner/lc-banner-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-banner/lc-banner.js'});require("pMain/components/lc-banner/lc-banner.js");$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lc-header data-v-1b855128'])
Z([3,'bs_bb pt_r data-v-1b855128'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'titleBarHeight']],[1,'px']]],[1,';']],[[2,'+'],[[2,'+'],[1,'line-height:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'titleBarHeight']],[1,'px']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'padding-top:'],[[2,'+'],[[6],[[7],[3,'screenInfo']],[3,'statusBarHeight']],[1,'px']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'color:'],[[7],[3,'fontColor']]],[1,';']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'backType']],[1,'none']],[[6],[[7],[3,'config']],[3,'imgBaseUrl']]])
Z([3,'header-left'])
Z([[7],[3,'needGap']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./pMain/components/lc-header/lc-header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var cF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
}
var oH=_n('slot')
_rz(z,oH,'name',4,e,s,gg)
_(cF,oH)
hG.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-header/lc-header.wxml'] = [$gwx1_XC_1, './pMain/components/lc-header/lc-header.wxml'];else __wxAppCode__['pMain/components/lc-header/lc-header.wxml'] = $gwx1_XC_1( './pMain/components/lc-header/lc-header.wxml' );
	;__wxRoute = "pMain/components/lc-header/lc-header";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-header/lc-header.js";define("pMain/components/lc-header/lc-header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-header/lc-header"],{1793:function(e,t,n){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=n("2f62");function c(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function o(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?c(Object(n),!0).forEach((function(t){a(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):c(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function a(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var i={name:"lc-header",props:{title:{type:String,default:""},backType:{type:String,default:"black"},bgColor:{type:String,default:"transparent"},fontColor:{type:String,default:"#333"},needGap:{type:Boolean,default:!0}},created:function(){var t=this;this.screenInfo.customBarHeight||e.getSystemInfo({success:function(n){var r=n.statusBarHeight,c=n.titleBarHeight,o=e.getMenuButtonBoundingClientRect();c=2*(o.top-r)+o.height,t.updateScreenInfo({statusBarHeight:r,titleBarHeight:c,customBarHeight:r+c})}})},computed:(0,r.mapState)(["config","screenInfo"]),methods:o(o({},(0,r.mapMutations)(["updateScreenInfo"])),{},{back:function(){e.navigateBack(),this.$emit("back")},home:function(){e.reLaunch({url:"/pHome/index/index"})}})};t.default=i}).call(this,n("543d").default)},"19cc":function(e,t,n){},"1bcd":function(e,t,n){var r=n("19cc");n.n(r).a},8325:function(e,t,n){n.r(t);var r=n("1793"),c=n.n(r);for(var o in r)["default"].indexOf(o)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(o);t.default=c.a},f307:function(e,t,n){n.r(t);var r=n("f632"),c=n("8325");for(var o in c)["default"].indexOf(o)<0&&function(e){n.d(t,e,(function(){return c[e]}))}(o);n("1bcd");var a=n("f0c5"),i=Object(a.a)(c.default,r.b,r.c,!1,null,"1b855128",null,!1,r.a,void 0);t.default=i.exports},f632:function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return c})),n.d(t,"a",(function(){}));var r=function(){this.$createElement;this._self._c},c=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-header/lc-header-create-component",{"pMain/components/lc-header/lc-header-create-component":function(e,t,n){n("543d").createComponent(n("f307"))}},[["pMain/components/lc-header/lc-header-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-header/lc-header.js'});require("pMain/components/lc-header/lc-header.js");$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'members']])
Z(z[0])
Z([3,'__e'])
Z([3,'row_c_c data-v-16f18265'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'jump']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'members']],[1,'']],[[7],[3,'index']]],[1,'key']]]]]]]]]]]]]]])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./pMain/components/lc-member-entrance/lc-member-entrance.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var oJ=_v()
_(r,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_mz(z,'view',['bindtap',4,'class',1,'data-event-opts',2],[],tM,aL,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,7,tM,aL,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,2,lK,e,s,gg,oJ,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.wxml'] = [$gwx1_XC_2, './pMain/components/lc-member-entrance/lc-member-entrance.wxml'];else __wxAppCode__['pMain/components/lc-member-entrance/lc-member-entrance.wxml'] = $gwx1_XC_2( './pMain/components/lc-member-entrance/lc-member-entrance.wxml' );
	;__wxRoute = "pMain/components/lc-member-entrance/lc-member-entrance";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-member-entrance/lc-member-entrance.js";define("pMain/components/lc-member-entrance/lc-member-entrance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-member-entrance/lc-member-entrance"],{"30b8":function(e,n,r){},3507:function(e,n,r){r.r(n);var t=r("da91"),o=r.n(t);for(var c in t)["default"].indexOf(c)<0&&function(e){r.d(n,e,(function(){return t[e]}))}(c);n.default=o.a},acb7:function(e,n,r){var t=r("30b8");r.n(t).a},bcf3:function(e,n,r){r.r(n);var t=r("dbcd"),o=r("3507");for(var c in o)["default"].indexOf(c)<0&&function(e){r.d(n,e,(function(){return o[e]}))}(c);r("acb7");var a=r("f0c5"),u=Object(a.a)(o.default,t.b,t.c,!1,null,"16f18265",null,!1,t.a,void 0);n.default=u.exports},da91:function(e,n,r){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var t=function(e){return e&&e.__esModule?e:{default:e}}(r("a34a")),o=r("2f62"),c=r("3ba8"),a=r("fa7d");function u(e,n,r,t,o,c,a){try{var u=e[c](a),i=u.value}catch(e){return void r(e)}u.done?n(i):Promise.resolve(i).then(t,o)}function i(e,n){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(e);n&&(t=t.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),r.push.apply(r,t)}return r}function m(e){for(var n=1;n<arguments.length;n++){var r=null!=arguments[n]?arguments[n]:{};n%2?i(Object(r),!0).forEach((function(n){f(e,n,r[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):i(Object(r)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(r,n))}))}return e}function f(e,n,r){return n in e?Object.defineProperty(e,n,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[n]=r,e}var b={name:"lc-banner",data:function(){return{membersInfo:{cardNumber:0,couponsNumber:0},memberCards:"",coupons:""}},props:{},computed:m(m({},(0,o.mapState)(["config","globalParams","merchantInfo"])),{},{members:function(){return[{key:"member",title:"我的会员卡",count:this.membersInfo.cardNumber,img:"welcome/icon_member.png"},{key:"coupon",title:"优惠券",count:this.membersInfo.couponsNumber,img:"welcome/icon_coupon.png"}]}}),methods:{getMemberReceiveQuantity:function(){var e=this;return function(e){return function(){var n=this,r=arguments;return new Promise((function(t,o){var c=e.apply(n,r);function a(e){u(c,t,o,a,i,"next",e)}function i(e){u(c,t,o,a,i,"throw",e)}a(void 0)}))}}(t.default.mark((function n(){var r,o,u,i;return t.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.prev=0,n.next=3,(0,c.$getMemberReceiveQuantity)((0,a.getCommonParams)({mini_code:e.globalParams.xcxCode,open_id:e.merchantInfo.mini_openid}));case 3:if(r=n.sent,"01"===(o=r.data).return_code&&"01"===o.result_code){n.next=7;break}return n.abrupt("return");case 7:u=o.member_card_number,i=o.coupons_number,e.membersInfo={cardNumber:u||0,couponsNumber:i||0},n.next=14;break;case 11:throw n.prev=11,n.t0=n.catch(0),new Error("getMemberReceiveQuantity failed:".concat(JSON.stringify(n.t0)));case 14:case"end":return n.stop()}}),n,null,[[0,11]])})))()},jump:function(n){var r="";switch(n){case"member":r="/pMember/myCards/myCards",(0,a.reportEvent)("click_home_vipcard");break;case"coupon":r="/pMember/myCoupons/myCoupons"}e.navigateTo({url:r})}},watch:{merchantInfo:function(e,n){e.mini_openid!==n.mini_openid&&e.mini_openid&&this.getMemberReceiveQuantity()},deep:!0}};n.default=b}).call(this,r("543d").default)},dbcd:function(e,n,r){r.d(n,"b",(function(){return t})),r.d(n,"c",(function(){return o})),r.d(n,"a",(function(){}));var t=function(){this.$createElement;this._self._c},o=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-member-entrance/lc-member-entrance-create-component",{"pMain/components/lc-member-entrance/lc-member-entrance-create-component":function(e,n,r){r("543d").createComponent(r("bcf3"))}},[["pMain/components/lc-member-entrance/lc-member-entrance-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-member-entrance/lc-member-entrance.js'});require("pMain/components/lc-member-entrance/lc-member-entrance.js");$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'tip data-v-6f55768e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'zhaoMu']]]]]]]]])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./pMain/components/lc-recruit-link/lc-recruit-link.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var fS=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,3,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.wxml'] = [$gwx1_XC_3, './pMain/components/lc-recruit-link/lc-recruit-link.wxml'];else __wxAppCode__['pMain/components/lc-recruit-link/lc-recruit-link.wxml'] = $gwx1_XC_3( './pMain/components/lc-recruit-link/lc-recruit-link.wxml' );
	;__wxRoute = "pMain/components/lc-recruit-link/lc-recruit-link";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-recruit-link/lc-recruit-link.js";define("pMain/components/lc-recruit-link/lc-recruit-link.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-recruit-link/lc-recruit-link"],{"1fa2":function(e,n,t){t.r(n);var r=t("9952"),c=t.n(r);for(var o in r)["default"].indexOf(o)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(o);n.default=c.a},"53b0":function(e,n,t){t.d(n,"b",(function(){return r})),t.d(n,"c",(function(){return c})),t.d(n,"a",(function(){}));var r=function(){this.$createElement;this._self._c},c=[]},9952:function(e,n,t){(function(e){function r(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),t.push.apply(t,r)}return t}function c(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o={name:"lc-recruit-link",data:function(){return{}},props:{},computed:function(e){for(var n=1;n<arguments.length;n++){var t=null!=arguments[n]?arguments[n]:{};n%2?r(Object(t),!0).forEach((function(n){c(e,n,t[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):r(Object(t)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))}))}return e}({},(0,t("2f62").mapState)(["config"])),methods:{zhaoMu:function(){e.navigateTo({url:"/pH5/h5/h5?url=".concat(encodeURIComponent("https://m.lcsw.cn/#/applyNewMerchant?sourceType=7"))})}}};n.default=o}).call(this,t("543d").default)},b6cf:function(e,n,t){},d01e:function(e,n,t){t.r(n);var r=t("53b0"),c=t("1fa2");for(var o in c)["default"].indexOf(o)<0&&function(e){t.d(n,e,(function(){return c[e]}))}(o);t("e094");var i=t("f0c5"),u=Object(i.a)(c.default,r.b,r.c,!1,null,"6f55768e",null,!1,r.a,void 0);n.default=u.exports},e094:function(e,n,t){var r=t("b6cf");t.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-recruit-link/lc-recruit-link-create-component",{"pMain/components/lc-recruit-link/lc-recruit-link-create-component":function(e,n,t){t("543d").createComponent(t("d01e"))}},[["pMain/components/lc-recruit-link/lc-recruit-link-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-recruit-link/lc-recruit-link.js'});require("pMain/components/lc-recruit-link/lc-recruit-link.js");$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-19240725'])
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
Z([3,'__e'])
Z([3,'btn data-v-19240725'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[1,'scan']]]]]]]]])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./pMain/components/lc-scan/lc-scan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var oV=_n('view')
_rz(z,oV,'class',0,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,1,e,s,gg)){cW.wxVkey=1
}
var oX=_mz(z,'view',['bindtap',2,'class',1,'data-event-opts',2],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,5,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(oV,oX)
cW.wxXCkey=1
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-scan/lc-scan.wxml'] = [$gwx1_XC_4, './pMain/components/lc-scan/lc-scan.wxml'];else __wxAppCode__['pMain/components/lc-scan/lc-scan.wxml'] = $gwx1_XC_4( './pMain/components/lc-scan/lc-scan.wxml' );
	;__wxRoute = "pMain/components/lc-scan/lc-scan";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-scan/lc-scan.js";define("pMain/components/lc-scan/lc-scan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-scan/lc-scan"],{"128e":function(e,n,t){var c=t("cc72");t.n(c).a},"5fbc":function(e,n,t){t.d(n,"b",(function(){return c})),t.d(n,"c",(function(){return r})),t.d(n,"a",(function(){}));var c=function(){this.$createElement;this._self._c},r=[]},"930b":function(e,n,t){t.r(n);var c=t("d7e6"),r=t.n(c);for(var o in c)["default"].indexOf(o)<0&&function(e){t.d(n,e,(function(){return c[e]}))}(o);n.default=r.a},cc72:function(e,n,t){},d7e6:function(e,n,t){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=t("2f62"),r=t("fa7d");function o(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var c=Object.getOwnPropertySymbols(e);n&&(c=c.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),t.push.apply(t,c)}return t}function a(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}var u={name:"lc-scan",data:function(){return{}},props:{},computed:function(e){for(var n=1;n<arguments.length;n++){var t=null!=arguments[n]?arguments[n]:{};n%2?o(Object(t),!0).forEach((function(n){a(e,n,t[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):o(Object(t)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))}))}return e}({},(0,c.mapState)(["config"])),methods:{scan:function(){e.scanCode({success:function(n){var t=n.result;(0,r.checkQrUrl)(t)&&e.redirectTo({url:"/pVip/pay/pay?q="+t})}}),(0,r.reportEvent)("click_home_scan")}}};n.default=u}).call(this,t("543d").default)},dbae:function(e,n,t){t.r(n);var c=t("5fbc"),r=t("930b");for(var o in r)["default"].indexOf(o)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(o);t("128e");var a=t("f0c5"),u=Object(a.a)(r.default,c.b,c.c,!1,null,"19240725",null,!1,c.a,void 0);n.default=u.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-scan/lc-scan-create-component",{"pMain/components/lc-scan/lc-scan-create-component":function(e,n,t){t("543d").createComponent(t("dbae"))}},[["pMain/components/lc-scan/lc-scan-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-scan/lc-scan.js'});require("pMain/components/lc-scan/lc-scan.js");$gwx1_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_5 || [];
function gz$gwx1_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'config']],[3,'imgBaseUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_5=true;
var x=['./pMain/components/lc-slogan/lc-slogan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_5_1()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-slogan/lc-slogan.wxml'] = [$gwx1_XC_5, './pMain/components/lc-slogan/lc-slogan.wxml'];else __wxAppCode__['pMain/components/lc-slogan/lc-slogan.wxml'] = $gwx1_XC_5( './pMain/components/lc-slogan/lc-slogan.wxml' );
	;__wxRoute = "pMain/components/lc-slogan/lc-slogan";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-slogan/lc-slogan.js";define("pMain/components/lc-slogan/lc-slogan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-slogan/lc-slogan"],{"1c50":function(n,e,t){var o=t("f7c9");t.n(o).a},"4d47":function(n,e,t){function o(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(n);e&&(o=o.filter((function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),t.push.apply(t,o)}return t}function c(n){for(var e=1;e<arguments.length;e++){var t=null!=arguments[e]?arguments[e]:{};e%2?o(Object(t),!0).forEach((function(e){r(n,e,t[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):o(Object(t)).forEach((function(e){Object.defineProperty(n,e,Object.getOwnPropertyDescriptor(t,e))}))}return n}function r(n,e,t){return e in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a={name:"lc-slogan",data:function(){return{}},props:{},computed:c(c({},(0,t("2f62").mapState)(["config"])),{},{sloganNum:function(){return parseInt(4*Math.random())}}),methods:{}};e.default=a},acd9:function(n,e,t){t.d(e,"b",(function(){return o})),t.d(e,"c",(function(){return c})),t.d(e,"a",(function(){}));var o=function(){this.$createElement;this._self._c},c=[]},f7c9:function(n,e,t){},fc63:function(n,e,t){t.r(e);var o=t("acd9"),c=t("feff");for(var r in c)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return c[n]}))}(r);t("1c50");var a=t("f0c5"),f=Object(a.a)(c.default,o.b,o.c,!1,null,"0a903faa",null,!1,o.a,void 0);e.default=f.exports},feff:function(n,e,t){t.r(e);var o=t("4d47"),c=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=c.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-slogan/lc-slogan-create-component",{"pMain/components/lc-slogan/lc-slogan-create-component":function(n,e,t){t("543d").createComponent(t("fc63"))}},[["pMain/components/lc-slogan/lc-slogan-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-slogan/lc-slogan.js'});require("pMain/components/lc-slogan/lc-slogan.js");$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'u-swiper-wrap data-v-235751ea'])
Z([[2,'+'],[[2,'+'],[1,'border-radius:'],[[2,'+'],[[7],[3,'borderRadius']],[1,'rpx']]],[1,';']])
Z([[7],[3,'autoplay']])
Z([3,'__e'])
Z(z[3])
Z([[7],[3,'circular']])
Z([3,'data-v-235751ea'])
Z([[7],[3,'elCurrent']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'animationfinish']],[[4],[[5],[[4],[[5],[[5],[1,'animationfinish']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'duration']])
Z([[7],[3,'interval']])
Z([[2,'?:'],[[7],[3,'effect3d']],[[2,'+'],[[7],[3,'effect3dPreviousMargin']],[1,'rpx']],[1,'0']])
Z(z[11])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'+'],[[7],[3,'height']],[1,'rpx']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'bgColor']]],[1,';']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[14])
Z(z[3])
Z([[4],[[5],[[5],[[5],[1,'u-list-image-wrap']],[1,'data-v-235751ea']],[[2,'?:'],[[2,'!='],[[7],[3,'uCurrent']],[[7],[3,'index']]],[1,'u-list-scale'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'listClick']],[[4],[[5],[[7],[3,'index']]]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'border-radius:'],[[2,'+'],[[7],[3,'borderRadius']],[1,'rpx']]],[1,';']],[[2,'+'],[[2,'+'],[1,'transform:'],[[2,'?:'],[[2,'&&'],[[7],[3,'effect3d']],[[2,'!='],[[7],[3,'uCurrent']],[[7],[3,'index']]]],[1,'scaleY(0.9)'],[1,'scaleY(1)']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'margin:'],[[2,'?:'],[[2,'&&'],[[7],[3,'effect3d']],[[2,'!='],[[7],[3,'uCurrent']],[[7],[3,'index']]]],[1,'0 20rpx'],[1,0]]],[1,';']]])
Z([[2,'&&'],[[7],[3,'title']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'title']]])
Z([3,'u-swiper-indicator data-v-235751ea'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'top:'],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'indicatorPos']],[1,'topLeft']],[[2,'=='],[[7],[3,'indicatorPos']],[1,'topCenter']]],[[2,'=='],[[7],[3,'indicatorPos']],[1,'topRight']]],[1,'16rpx'],[1,'auto']]],[1,';']],[[2,'+'],[[2,'+'],[1,'bottom:'],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'indicatorPos']],[1,'bottomLeft']],[[2,'=='],[[7],[3,'indicatorPos']],[1,'bottomCenter']]],[[2,'=='],[[7],[3,'indicatorPos']],[1,'bottomRight']]],[1,'16rpx'],[1,'auto']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'justify-content:'],[[7],[3,'justifyContent']]],[1,';']]],[[2,'+'],[[2,'+'],[1,'padding:'],[[2,'+'],[1,'0 '],[[2,'?:'],[[7],[3,'effect3d']],[1,'0'],[1,'0']]]],[1,';']]])
Z([[2,'=='],[[7],[3,'mode']],[1,'rect']])
Z([[2,'=='],[[7],[3,'mode']],[1,'dot']])
Z([[2,'=='],[[7],[3,'mode']],[1,'round']])
Z([[2,'=='],[[7],[3,'mode']],[1,'number']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./pMain/components/lc-swiper/lc-swiper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var b3=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o4=_mz(z,'swiper',['autoplay',2,'bindanimationfinish',1,'bindchange',2,'circular',3,'class',4,'current',5,'data-event-opts',6,'duration',7,'interval',8,'nextMargin',9,'previousMargin',10,'style',11],[],e,s,gg)
var x5=_v()
_(o4,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['catchtap',18,'class',1,'data-event-opts',2,'style',3],[],c8,f7,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,22,c8,f7,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,16,o6,e,s,gg,x5,'item','index','index')
_(b3,o4)
var lCB=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,25,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,26,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(lCB,eFB)
if(_oz(z,27,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(lCB,bGB)
if(_oz(z,28,e,s,gg)){bGB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
_(b3,lCB)
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/components/lc-swiper/lc-swiper.wxml'] = [$gwx1_XC_6, './pMain/components/lc-swiper/lc-swiper.wxml'];else __wxAppCode__['pMain/components/lc-swiper/lc-swiper.wxml'] = $gwx1_XC_6( './pMain/components/lc-swiper/lc-swiper.wxml' );
	;__wxRoute = "pMain/components/lc-swiper/lc-swiper";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/components/lc-swiper/lc-swiper.js";define("pMain/components/lc-swiper/lc-swiper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/components/lc-swiper/lc-swiper"],{2691:function(t,e,n){n.r(e);var i=n("b98e"),o=n.n(i);for(var r in i)["default"].indexOf(r)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(r);e.default=o.a},"28ae":function(t,e,n){n.d(e,"b",(function(){return i})),n.d(e,"c",(function(){return o})),n.d(e,"a",(function(){}));var i=function(){var t=this,e=(t.$createElement,t._self._c,t.__map(t.list,(function(e,n){return{$orig:t.__get_orig(e),s0:t.title&&e.title?t.__get_style([{"padding-bottom":t.titlePaddingBottom},t.titleStyle]):null}})));t.$mp.data=Object.assign({},{$root:{l0:e}})},o=[]},"45c8":function(t,e,n){n.r(e);var i=n("28ae"),o=n("2691");for(var r in o)["default"].indexOf(r)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(r);n("5fcc");var u=n("f0c5"),a=Object(u.a)(o.default,i.b,i.c,!1,null,"235751ea",null,!1,i.a,void 0);e.default=a.exports},"5fcc":function(t,e,n){var i=n("8560");n.n(i).a},8560:function(t,e,n){},b98e:function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i={name:"lc-swiper",props:{list:{type:Array,default:function(){return[]}},title:{type:Boolean,default:!1},indicator:{type:Object,default:function(){return{}}},borderRadius:{type:[Number,String],default:8},interval:{type:[String,Number],default:3e3},mode:{type:String,default:"round"},height:{type:[Number,String],default:250},indicatorPos:{type:String,default:"bottomCenter"},effect3d:{type:Boolean,default:!1},effect3dPreviousMargin:{type:[Number,String],default:50},autoplay:{type:Boolean,default:!0},duration:{type:[Number,String],default:500},circular:{type:Boolean,default:!0},imgMode:{type:String,default:"aspectFill"},name:{type:String,default:"image"},bgColor:{type:String,default:"#f3f4f6"},current:{type:[Number,String],default:0},titleStyle:{type:Object,default:function(){return{}}}},watch:{list:function(t,e){t.length!==e.length&&(this.uCurrent=0)},current:function(t){this.uCurrent=t}},data:function(){return{uCurrent:this.current}},computed:{justifyContent:function(){return"topLeft"==this.indicatorPos||"bottomLeft"==this.indicatorPos?"flex-start":"topCenter"==this.indicatorPos||"bottomCenter"==this.indicatorPos?"center":"topRight"==this.indicatorPos||"bottomRight"==this.indicatorPos?"flex-end":void 0},titlePaddingBottom:function(){return"none"==this.mode?"12rpx":["bottomLeft","bottomCenter","bottomRight"].indexOf(this.indicatorPos)>=0&&"number"==this.mode?"60rpx":["bottomLeft","bottomCenter","bottomRight"].indexOf(this.indicatorPos)>=0&&"number"!=this.mode?"40rpx":"12rpx"},elCurrent:function(){return Number(this.current)}},methods:{listClick:function(t){this.$emit("click",t)},change:function(t){var e=t.detail.current;this.uCurrent=e,this.$emit("change",e)},animationfinish:function(t){}},mounted:function(){}};e.default=i}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pMain/components/lc-swiper/lc-swiper-create-component",{"pMain/components/lc-swiper/lc-swiper-create-component":function(t,e,n){n("543d").createComponent(n("45c8"))}},[["pMain/components/lc-swiper/lc-swiper-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pMain/components/lc-swiper/lc-swiper.js'});require("pMain/components/lc-swiper/lc-swiper.js");$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pay-result data-v-ef212b74'])
Z([[2,'&&'],[[6],[[7],[3,'config']],[3,'imgBaseUrl']],[[6],[[7],[3,'tradeStatus']],[3,'statusImg']]])
Z([[2,'!'],[[6],[[7],[3,'tradeStatus']],[3,'status']]])
Z([[6],[[7],[3,'orderDeatil']],[3,'out_trade_no']])
Z([3,'pay-info data-v-ef212b74'])
Z([[2,'&&'],[[6],[[7],[3,'tradeStatus']],[3,'status']],[[6],[[7],[3,'orderDeatil']],[3,'terminal_time']]])
Z([[6],[[7],[3,'orderDeatil']],[3,'total_fee']])
Z([[6],[[7],[3,'queryParams']],[3,'remark']])
Z([[7],[3,'isShowHalfScreenAd']])
Z([3,'__l'])
Z([3,'data-v-ef212b74'])
Z([3,'4e565ffb-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./pMain/result/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,2,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,3,e,s,gg)){cLB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',4,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,5,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,6,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(oNB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(cLB,oNB)
}
var hMB=_v()
_(xIB,hMB)
if(_oz(z,8,e,s,gg)){hMB.wxVkey=1
var aRB=_mz(z,'lc-half-screen-ad',['bind:__l',9,'class',1,'vueId',2],[],e,s,gg)
_(hMB,aRB)
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
hMB.wxXCkey=3
_(r,xIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/result/result.wxml'] = [$gwx1_XC_7, './pMain/result/result.wxml'];else __wxAppCode__['pMain/result/result.wxml'] = $gwx1_XC_7( './pMain/result/result.wxml' );
	;__wxRoute = "pMain/result/result";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/result/result.js";define("pMain/result/result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/result/result"],{"16a0":function(e,t,r){r.d(t,"b",(function(){return a})),r.d(t,"c",(function(){return i})),r.d(t,"a",(function(){return n}));var n={lcHalfScreenAd:function(){return r.e("components/lc-half-screen-ad/lc-half-screen-ad").then(r.bind(null,"e7f2"))}},a=function(){this.$createElement;this._self._c},i=[]},1753:function(e,t,r){r.r(t);var n=r("16a0"),a=r("ef1f");for(var i in a)["default"].indexOf(i)<0&&function(e){r.d(t,e,(function(){return a[e]}))}(i);r("6705");var o=r("f0c5"),u=Object(o.a)(a.default,n.b,n.c,!1,null,"ef212b74",null,!1,n.a,void 0);t.default=u.exports},"1dad":function(e,t,r){(function(e){function t(e){return e&&e.__esModule?e:{default:e}}r("6cdc"),t(r("66fd")),e(t(r("1753")).default)}).call(this,r("543d").createPage)},"5ff8":function(e,t,r){},6705:function(e,t,r){var n=r("5ff8");r.n(n).a},"72a3":function(e,t,r){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=function(e){return e&&e.__esModule?e:{default:e}}(r("a34a")),a=r("2f62"),i=r("3ba8"),o=r("fa7d"),u=r("e2bf");function c(e,t,r,n,a,i,o){try{var u=e[i](o),c=u.value}catch(e){return void r(e)}u.done?t(c):Promise.resolve(c).then(n,a)}function s(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,n)}return r}function f(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?s(Object(r),!0).forEach((function(t){l(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):s(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function l(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var d={data:function(){return{queryParams:{remark:"",terminalTime:"",terminalTrace:""},tradeStatus:{status:!1,text:"",statusImg:""},orderDeatil:{},tradeStateText:{SUCCESS:"支付成功",REFUND:"转入退款",NOTPAY:"未支付",CLOSED:"已关闭",USERPAYING:"用户支付中",REVOKED:"已撤销",NOPAY:"支付超时",PAYERROR:"支付失败"},isShowHalfScreenAd:!1,hasShowHalfScreenAd:!1}},computed:f({},(0,a.mapState)(["config","merchantInfo","miniappAdvertise"])),onLoad:function(e){var t=e.terminalTime,r=void 0===t?"":t,n=e.terminalTrace,a=void 0===n?"":n,i=e.remark,o=void 0===i?"":i,u=e.terminalId,c=void 0===u?"":u;r&&a&&(this.queryParams={terminalTime:r,terminalTrace:a,remark:o,terminalId:c},this.queryOrder())},onHide:function(){this.isShowHalfScreenAd=!1},methods:f(f({},(0,a.mapMutations)(["updateGlobalParams","updateMemberInfo"])),{},{queryOrder:function(){var e=this;return function(e){return function(){var t=this,r=arguments;return new Promise((function(n,a){var i=e.apply(t,r);function o(e){c(i,n,a,o,u,"next",e)}function u(e){c(i,n,a,o,u,"throw",e)}o(void 0)}))}}(n.default.mark((function t(){var r,a,c,s,l,d,m,p;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.queryParams,a=r.terminalTime,c=r.terminalTrace,s=r.terminalId,l={terminal_time:a,terminal_trace:c},s&&(l.terminal_id=s),t.prev=3,t.next=6,(0,i.$taikaQuery)((0,o.getCommonParams)(l));case 6:if(d=t.sent,m=d.data,e.orderDeatil=f(f({},m),{},{terminal_time:e.$dayjs(m.terminal_time).format("YYYY-MM-DD HH:mm:ss"),total_fee:(0,u.transF2YO)(m.total_fee)}),"01"===m.return_code&&"01"===m.result_code){t.next=12;break}return e.orderFail(),t.abrupt("return");case 12:p="SUCCESS"===m.trade_state,e.tradeStatus={status:p,text:e.tradeStateText[p],statusImg:p?"pay_success_new":"pay_error_new"},t.next=20;break;case 16:throw t.prev=16,t.t0=t.catch(3),e.orderFail(),new Error("queryOrder failed:".concat(JSON.stringify(t.t0)));case 20:case"end":return t.stop()}}),t,null,[[3,16]])})))()},orderFail:function(){this.tradeStatus={status:!1,text:"状态异常",statusImg:"pay_error_new"}},btnClick:(0,o.throttle)((function(){if(this.tradeStatus.status){var t=this.merchantInfo.adstatus;if("0"==t&&this.miniappAdvertise.uuid){if(this.updateGlobalParams({adRefresh:!0}),this.hasShowHalfScreenAd)return void wx.exitMiniProgram({fail:function(){e.reLaunch({url:"/pMain/welcome/welcome"})}});"1"===this.miniappAdvertise.ad_type&&(this.isShowHalfScreenAd=!0,this.hasShowHalfScreenAd=!0),(0,o.adJump)({adstatus:t,price:(0,u.transF2YO)(this.orderDeatil.total_fee),trade_no:this.orderDeatil.trade_no,terminal_time:this.orderDeatil.trade_time})}else e.reLaunch({url:"/pMain/welcome/welcome"})}else this.queryOrder()}))})};t.default=d}).call(this,r("543d").default)},ef1f:function(e,t,r){r.r(t);var n=r("72a3"),a=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(e){r.d(t,e,(function(){return n[e]}))}(i);t.default=a.a}},[["1dad","common/runtime","common/vendor","pMain/common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pMain/result/result.js'});require("pMain/result/result.js");$gwx1_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_8 || [];
function gz$gwx1_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'welcome data-v-61ef0d02'])
Z([3,'none'])
Z([3,'__l'])
Z([3,'data-v-61ef0d02'])
Z([3,'扫呗支付'])
Z([3,'6828a555-1'])
Z([3,'__e'])
Z([3,'banner_style data-v-61ef0d02'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toZhaoMu']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'headerStyle']])
Z([[2,'&&'],[[6],[[7],[3,'globalParams']],[3,'xcxCode']],[[6],[[7],[3,'merchantInfo']],[3,'mini_openid']]])
Z(z[2])
Z(z[6])
Z(z[6])
Z(z[3])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^bannersLen']],[[4],[[5],[[4],[[5],[1,'getBannersLen']]]]]]]],[[4],[[5],[[5],[1,'^getCurrentImg']],[[4],[[5],[[4],[[5],[1,'getCurrentImg']]]]]]]]])
Z([3,'6828a555-2'])
Z(z[2])
Z(z[3])
Z([3,'6828a555-3'])
Z(z[2])
Z(z[3])
Z([3,'6828a555-4'])
Z(z[2])
Z(z[3])
Z([3,'6828a555-5'])
Z(z[2])
Z(z[3])
Z([3,'6828a555-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_8=true;
var x=['./pMain/welcome/welcome.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_8_1()
var eTB=_n('view')
_rz(z,eTB,'class',0,e,s,gg)
var bUB=_mz(z,'welcome-lc-header',['backType',1,'bind:__l',1,'class',2,'title',3,'vueId',4],[],e,s,gg)
_(eTB,bUB)
var oVB=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,10,e,s,gg)){xWB.wxVkey=1
var oXB=_mz(z,'welcome-lc-banner',['bind:__l',11,'bind:bannersLen',1,'bind:getCurrentImg',2,'class',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(xWB,oXB)
}
xWB.wxXCkey=1
xWB.wxXCkey=3
_(eTB,oVB)
var fYB=_mz(z,'welcome-lc-member-entrance',['bind:__l',17,'class',1,'vueId',2],[],e,s,gg)
_(eTB,fYB)
var cZB=_mz(z,'welcome-lc-scan',['bind:__l',20,'class',1,'vueId',2],[],e,s,gg)
_(eTB,cZB)
var h1B=_mz(z,'welcome-lc-recruit-link',['bind:__l',23,'class',1,'vueId',2],[],e,s,gg)
_(eTB,h1B)
var o2B=_mz(z,'welcome-lc-slogan',['bind:__l',26,'class',1,'vueId',2],[],e,s,gg)
_(eTB,o2B)
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pMain/welcome/welcome.wxml'] = [$gwx1_XC_8, './pMain/welcome/welcome.wxml'];else __wxAppCode__['pMain/welcome/welcome.wxml'] = $gwx1_XC_8( './pMain/welcome/welcome.wxml' );
	;__wxRoute = "pMain/welcome/welcome";__wxRouteBegin = true;__wxAppCurrentFile__="pMain/welcome/welcome.js";define("pMain/welcome/welcome.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pMain/welcome/welcome"],{"11f2":function(e,n,t){var r=t("5092");t.n(r).a},"3b3f":function(e,n,t){t.r(n);var r=t("6bcc"),c=t("3edc");for(var o in c)["default"].indexOf(o)<0&&function(e){t.d(n,e,(function(){return c[e]}))}(o);t("524f"),t("11f2");var a=t("f0c5"),u=Object(a.a)(c.default,r.b,r.c,!1,null,"61ef0d02",null,!1,r.a,void 0);n.default=u.exports},"3edc":function(e,n,t){t.r(n);var r=t("d100"),c=t.n(r);for(var o in r)["default"].indexOf(o)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(o);n.default=c.a},5092:function(e,n,t){},"524f":function(e,n,t){var r=t("fa22");t.n(r).a},"6bcc":function(e,n,t){t.d(n,"b",(function(){return c})),t.d(n,"c",(function(){return o})),t.d(n,"a",(function(){return r}));var r={welcomeLcHeader:function(){return t.e("pMain/components/lc-header/lc-header").then(t.bind(null,"f307"))},welcomeLcBanner:function(){return t.e("pMain/components/lc-banner/lc-banner").then(t.bind(null,"f30a"))},welcomeLcMemberEntrance:function(){return t.e("pMain/components/lc-member-entrance/lc-member-entrance").then(t.bind(null,"bcf3"))},welcomeLcScan:function(){return t.e("pMain/components/lc-scan/lc-scan").then(t.bind(null,"dbae"))},welcomeLcRecruitLink:function(){return t.e("pMain/components/lc-recruit-link/lc-recruit-link").then(t.bind(null,"d01e"))},welcomeLcSlogan:function(){return t.e("pMain/components/lc-slogan/lc-slogan").then(t.bind(null,"fc63"))}},c=function(){this.$createElement;this._self._c},o=[]},d100:function(e,n,t){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var r=function(e){return e&&e.__esModule?e:{default:e}}(t("a34a")),c=t("2f62"),o=t("3ba8"),a=t("fa7d");function u(e,n,t,r,c,o,a){try{var u=e[o](a),i=u.value}catch(e){return void t(e)}u.done?n(i):Promise.resolve(i).then(r,c)}function i(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),t.push.apply(t,r)}return t}function f(e){for(var n=1;n<arguments.length;n++){var t=null!=arguments[n]?arguments[n]:{};n%2?i(Object(t),!0).forEach((function(n){l(e,n,t[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):i(Object(t)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))}))}return e}function l(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}var d={data:function(){return{showDefaultBg:!0,currentIndexBg:""}},computed:f(f({},(0,c.mapState)(["config","globalParams","merchantInfo"])),{},{sloganNum:function(){return parseInt(4*Math.random())},headerStyle:function(){var e=this.config.imgBaseUrl+"welcome/default.png",n=this.showDefaultBg?e:this.currentIndexBg;return"\n\t\t\t\t\twidth: 750rpx;\n\t\t\t\t\theight: 452rpx;\n\t\t\t\t\tbackground: url(".concat(n,") 0 0 no-repeat;\n\t\t\t\t\tbackground-size: 100%;\n\t\t\t\t\t")}}),methods:f(f({},(0,c.mapMutations)(["updateMerchantInfo","updateMemberInfo","updateGlobalParams"])),{},{onShow:function(){this.updateMerchantInfo({}),this.updateMemberInfo({}),this.getXcxCode()},getXcxCode:function(){var e=this;(0,a.getXcxCode)().then((function(n){e.updateGlobalParams({xcxCode:n.code}),e.queryUser(n.code)})).catch((function(n){throw(0,a.showAlert)("微信配置获取失败,请重新进入"),new Error("会员台卡首页获取小程序code失败:".concat(JSON.stringify(n),",时间_").concat(e.$dayjs().format("YYYYMMDDHHmmss")))}))},queryUser:function(e){var n=this;return function(e){return function(){var n=this,t=arguments;return new Promise((function(r,c){var o=e.apply(n,t);function a(e){u(o,r,c,a,i,"next",e)}function i(e){u(o,r,c,a,i,"throw",e)}a(void 0)}))}}(r.default.mark((function t(){var c,u;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,o.$queryUser)((0,a.getCommonParams)({mini_code:e}));case 3:if(c=t.sent,"01"===(u=c.data).return_code&&"01"===u.result_code){t.next=7;break}return t.abrupt("return");case 7:n.updateMerchantInfo({mini_openid:u.data.user_id}),t.next=13;break;case 10:throw t.prev=10,t.t0=t.catch(0),new Error("queryUser failed:".concat(JSON.stringify(t.t0)));case 13:case"end":return t.stop()}}),t,null,[[0,10]])})))()},toZhaoMu:function(){this.showDefaultBg&&e.navigateTo({url:"/pH5/h5/h5?type=slogan"})},getBannersLen:function(e){this.showDefaultBg=0===e},getCurrentImg:function(e,n){var t=this;setTimeout((function(){t.currentIndexBg=e}),n)}})};n.default=d}).call(this,t("543d").default)},ecf8:function(e,n,t){(function(e){function n(e){return e&&e.__esModule?e:{default:e}}t("6cdc"),n(t("66fd")),e(n(t("3b3f")).default)}).call(this,t("543d").createPage)},fa22:function(e,n,t){}},[["ecf8","common/runtime","common/vendor","pMain/common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pMain/welcome/welcome.js'});require("pMain/welcome/welcome.js");