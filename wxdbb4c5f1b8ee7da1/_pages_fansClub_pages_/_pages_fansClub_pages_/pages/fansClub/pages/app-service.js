var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/fansClub/pages/activity/attendance.json'] = {"navigationBarTitleText":"到场影迷","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"fans-export":"../tpl/export/index","fans-input":"../tpl/input/index"}};
		__wxAppCode__['pages/fansClub/pages/activity/detail.json'] = {"navigationBarTitleText":"活动详情","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"fans-navigation":"../tpl/navgation/index"}};
		__wxAppCode__['pages/fansClub/pages/activity/enroll-result.json'] = {"navigationBarTitleText":"报名结果","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"fans-modal":"../tpl/modal/index"}};
		__wxAppCode__['pages/fansClub/pages/activity/enroll-session.json'] = {"navigationBarTitleText":"活动报名","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"select-group":"../tpl/select-group/index"}};
		__wxAppCode__['pages/fansClub/pages/activity/enroll-submit.json'] = {"navigationBarTitleText":"活动报名","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"stepper":"../tpl/stepper/index","my-input":"../tpl/input/index"}};
		__wxAppCode__['pages/fansClub/pages/activity/list.json'] = {"enablePullDownRefresh":true,"navigationBarTitleText":"猫眼影迷会","navigationStyle":"custom","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"fans-tabbar":"../tpl/tabbar/index","fans-navigation":"../tpl/navgation/index"}};
		__wxAppCode__['pages/fansClub/pages/activity/sign.json'] = {"navigationBarTitleText":"签到","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"my-input":"../tpl/input/index","fans-modal":"../tpl/modal/index"}};
		__wxAppCode__['pages/fansClub/pages/tpl/export/index.json'] = {"component":true,"usingComponents":{"fans-modal":"../modal/index","fans-input":"../input/index"}};
		__wxAppCode__['pages/fansClub/pages/tpl/input/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/tpl/modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/tpl/navgation/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/tpl/select-group/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/tpl/stepper/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/tpl/tabbar/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/tpl/textarea/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/user/examination.json'] = {"navigationBarTitleText":"报名用户","enablePullDownRefresh":true,"onReachBottomDistance":0,"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"fans-export":"../tpl/export/index"}};
		__wxAppCode__['pages/fansClub/pages/user/group-info.json'] = {"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}};
		__wxAppCode__['pages/fansClub/pages/user/group.json'] = {"navigationBarTitleText":"创建群组","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"fans-textarea":"../tpl/textarea/index"}};
		__wxAppCode__['pages/fansClub/pages/user/index.json'] = {"navigationBarTitleText":"猫眼影迷会","navigationStyle":"custom","navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"fans-tabbar":"../tpl/tabbar/index","fans-navigation":"../tpl/navgation/index"}};
		__wxAppCode__['pages/fansClub/pages/user/manual-examination.json'] = {"navigationBarTitleText":"待报名审核","onReachBottomDistance":0,"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{"my-input":"../tpl/input/index","fans-modal":"../tpl/modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/fansClub/pages/activity/attendance.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/fansClub/pages/activity/detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/fansClub/pages/activity/enroll-result.wxml"]=["./footer.wxml","./pages/fansClub/pages/activity/tpl/enroll.wxml",];__WXML_DEP__["./pages/fansClub/pages/activity/enroll-session.wxml"]=["./footer.wxml","./pages/fansClub/pages/activity/tpl/enroll.wxml","./tpl/mobile-confirm.wxml",];__WXML_DEP__["./pages/fansClub/pages/activity/enroll-submit.wxml"]=["./footer.wxml","./pages/fansClub/pages/activity/tpl/enroll.wxml",];__WXML_DEP__["./pages/fansClub/pages/activity/list.wxml"]=["./footer.wxml","./tpl/search/_search-bar.wxml",];__WXML_DEP__["./pages/fansClub/pages/activity/sign.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/fansClub/pages/user/examination.wxml"]=["./footer.wxml","./pages/fansClub/pages/user/tpl/candidate-item.wxml",];__WXML_DEP__["./pages/fansClub/pages/user/group-info.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/fansClub/pages/user/group.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/fansClub/pages/user/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/fansClub/pages/user/manual-examination.wxml"]=["./footer.wxml","./pages/fansClub/pages/user/tpl/candidate-item.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29 || [];
function gz$gwx29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_1
__WXML_GLOBAL__.ops_cached.$gwx29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-main'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_1
}
function gz$gwx29_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_2)return __WXML_GLOBAL__.ops_cached.$gwx29_2
__WXML_GLOBAL__.ops_cached.$gwx29_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'candidate-item'])
Z([[2,'?:'],[[7],[3,'hasCheckbox']],[1,'toggleSelect'],[1,'']])
Z([3,'candidate one-px-border-bottom'])
Z([[7],[3,'index']])
Z([[7],[3,'userId']])
Z([[7],[3,'hasCheckbox']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,104]],[[2,'==='],[[7],[3,'meetTimeLine']],[1,0]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,106]],[[2,'==='],[[7],[3,'meetTimeLine']],[1,0]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]],[[2,'>'],[[6],[[7],[3,'briefInfo']],[3,'remainingNum']],[[7],[3,'approvedNum']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_2);return __WXML_GLOBAL__.ops_cached.$gwx29_2
}
__WXML_GLOBAL__.ops_set.$gwx29=z;
__WXML_GLOBAL__.ops_init.$gwx29=true;
var nv_require=function(){var nnm={"p_./pages/fansClub/pages/activity/tpl/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/fansClub/pages/activity/attendance.wxml']={};
f_['./pages/fansClub/pages/activity/attendance.wxml']['format'] =f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] || nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
f_['./pages/fansClub/pages/activity/attendance.wxml']['format']();

f_['./pages/fansClub/pages/activity/enroll-result.wxml']={};
f_['./pages/fansClub/pages/activity/enroll-result.wxml']['result'] =f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] || nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
f_['./pages/fansClub/pages/activity/enroll-result.wxml']['result']();

f_['./pages/fansClub/pages/activity/tpl/enroll.wxml']={};
f_['./pages/fansClub/pages/activity/tpl/enroll.wxml']['format'] =f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] || nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
f_['./pages/fansClub/pages/activity/tpl/enroll.wxml']['format']();

f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] = nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_TYPE_MAP = ({'nv_enroll':['城市：','影院：','场次：'],'nv_result':['城市：','影院：','场次信息：','联系方式：'],});function nv_infos(nv_type,nv_data){var nv_names = nv_TYPE_MAP[((nt_0=(nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];return(nv_data.nv_map((function (nv_v,nv_i){return(({nv_name:nv_names[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))],nv_content:nv_v,}))})))};function nv_getIconClass(nv_index,nv_current){if (nv_index === nv_current){return('pending')};if (nv_index < nv_current){return('finished')};return('next')};var nv_ATTENDANCE_STATUS = ({'nv_0':'enroll','nv_1':'sign','nv_2':'ticket','nv_3':'commented',});function nv_getCommentArray(nv_number){var nv_result = [];var nv_count = 5;while(nv_count > 0){if (nv_number < 2){nv_result.nv_push(0.5)} else if (nv_number >= 2){nv_result.nv_push(1)} else {nv_result.nv_push(0)};nv_number = nv_number - 2;nv_count--};return(nv_result)};nv_module.nv_exports.nv_status = nv_ATTENDANCE_STATUS;nv_module.nv_exports.nv_infos = nv_infos;nv_module.nv_exports.nv_getIconClass = nv_getIconClass;nv_module.nv_exports.nv_getCommentArray = nv_getCommentArray;return nv_module.nv_exports;}

var x=['./pages/fansClub/pages/activity/tpl/enroll.wxml','./pages/fansClub/pages/user/tpl/candidate-item.wxml'];d_[x[0]]={}
d_[x[0]]["activity-main"]=function(e,s,r,gg){
var z=gz$gwx29_1()
var b=x[0]+':activity-main'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/activity/tpl/enroll.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["candidate-item"]=function(e,s,r,gg){
var z=gz$gwx29_2()
var b=x[1]+':candidate-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/user/tpl/candidate-item.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx29_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/tpl/enroll.wxml'] = [$gwx29, './pages/fansClub/pages/activity/tpl/enroll.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/tpl/enroll.wxml'] = $gwx29( './pages/fansClub/pages/activity/tpl/enroll.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/tpl/candidate-item.wxml'] = [$gwx29, './pages/fansClub/pages/user/tpl/candidate-item.wxml'];else __wxAppCode__['pages/fansClub/pages/user/tpl/candidate-item.wxml'] = $gwx29( './pages/fansClub/pages/user/tpl/candidate-item.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/fansClub/pages/scripts/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,r,e){var n=String(t);return!n||n.length>=r?t:""+Array(r+1-n.length).join(e)+t}module.exports={promisify:function(t,r){return new Promise((function(e,n){t({options:r,success:function(t){e(t)},fail:function(t){n(t)}})}))},safeGet:function(t,r,e){var n=r.replace(/\[([^\[\]]*)\]/g,".$1.").split(".").filter((function(t){return""!==t})).reduce((function(t,r){return t&&t[r]}),t);return void 0===n?e:n},formatDate:function(r,e){var n=new Date(r);return e.replace(/\[.*?\]|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,(function(r){switch(r){case"YY":return n.getFullYear().slice(-2);case"YYYY":return n.getFullYear();case"MM":return t(n.getMonth()+1,2,"0");case"DD":return t(n.getDate(),2,"0");case"HH":return t(n.getHours(),2,"0");case"mm":return t(n.getMinutes(),2,"0");default:return n}}))},padStart:t,calStrLen:function(t){var r=0;t=""+t;var e=!0,n=!1,u=void 0;try{for(var a,i=t[Symbol.iterator]();!(e=(a=i.next()).done);e=!0)a.value,r++}catch(t){n=!0,u=t}finally{try{!e&&i.return&&i.return()}finally{if(n)throw u}}return r}}}();
},{isPage:false,isComponent:false,currentFile:'pages/fansClub/pages/scripts/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/fansClub/pages/tpl/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();module.exports={showModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.emit("SHOW_MODAL",o)},hideModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.emit("HIDE_MODAL",o)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/fansClub/pages/tpl/modal/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/fansClub/pages/user/tpl/examination-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();module.exports={getExamineUsers:function(n,t){return e.request().get("/api/planetplus/home/responsible/examineUsers.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).proxyhost("fansclub").query({fanActivityItemId:n,phoneNum:t}).end()},submitExamine:function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],s=arguments[2];return e.request().post("/api/planetplus/home/responsible/examine.json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).proxyhost("fansclub").send({fanActivityItemId:n,userIdList:t,random:s}).end()}}}();
},{isPage:false,isComponent:false,currentFile:'pages/fansClub/pages/user/tpl/examination-api.js'});$gwx29_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_0 || [];
function gz$gwx29_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-container'])
Z([3,'onBlur'])
Z([3,'onConfirm'])
Z([3,'onFocus'])
Z([3,'onInput'])
Z([3,'search'])
Z([3,'search-input'])
Z([3,'请输入手机号'])
Z([3,'number'])
Z([[7],[3,'searchText']])
Z([[2,'&&'],[[7],[3,'isSearchBoxEmpty']],[[2,'!'],[[7],[3,'isSearching']]]])
Z([3,'switchTab'])
Z([3,'header-tabs-container'])
Z([[2,'==='],[[7],[3,'needSignUp']],[1,'0']])
Z([3,'attendance'])
Z([[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isSearchBoxEmpty']]],[[7],[3,'isSearching']]],[1,'margin-top: 144rpx'],[1,'']])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,3]],[1,'onOpenComment'],[1,'']])
Z([3,'attendance-item-status'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([[6],[[7],[3,'item']],[3,'userName']])
Z(z[17])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,3]])
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'showComment']])
Z([[7],[3,'showExport']])
Z([[7],[3,'activityId']])
Z([1,3])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_0=true;
var x=['./pages/fansClub/pages/activity/attendance.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_0_1()
var oD=e_[x[0]].j
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var cI=_mz(z,'fans-input',['catch:blur',1,'catch:confirm',1,'catch:focus',2,'catch:input',3,'confirmType',4,'containerClass',5,'placeholder',6,'type',7,'value',8],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oH,oJ)
}
oH.wxXCkey=1
_(r,hG)
var aL=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'view',['catchtap',18,'class',1,'data-img',2,'data-name',3,'data-userid',4],[],xQ,oP,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,23,xQ,oP,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,16,bO,e,s,gg,eN,'item','index','{{item.userId}}')
var tM=_v()
_(aL,tM)
if(_oz(z,24,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(r,aL)
var fE=_v()
_(r,fE)
if(_oz(z,25,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(r,cF)
if(_oz(z,26,e,s,gg)){cF.wxVkey=1
var oV=_mz(z,'fans-export',['activityId',27,'type',1],[],e,s,gg)
_(cF,oV)
}
_ic(x[1],e_,x[0],e,s,r,gg);
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/attendance.wxml'] = [$gwx29_XC_0, './pages/fansClub/pages/activity/attendance.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/attendance.wxml'] = $gwx29_XC_0( './pages/fansClub/pages/activity/attendance.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/attendance";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/attendance.js";define("pages/fansClub/pages/activity/attendance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},n=require("../../../../scripts/utils").debounce,i=getApp(),a=function(t,e){return t+e.seatNum};i.MoviePage({data:{navBar:{title:"到场影迷"},list:[],activeTab:"all",showComment:!1,isSearchBoxEmpty:!0,searchText:"",showExport:!1,isSearching:!1,needSignUp:null},inputValue:"",current:0,step:50,listSource:[],onLoad:function(t){this.fanActivityItemId=t.fanActivityItemId,this.needSignUp=t.needSignUp,this.setData({activityId:this.fanActivityItemId,needSignUp:this.needSignUp}),this.onSearch=n(this.fetchData.bind(this),500)},onShow:function(){this.fetchData()},onReachBottom:function(){var t=this.data,e=t.list,n=(t.activeTab,this.current),i=this.listSource;if(n<i.length){var a=n+this.step;n=a,this.setData({list:e.concat(i.slice(n,a))})}},fetchData:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"all",s=this.fanActivityItemId,o=this.inputValue;s&&i.request().get("/api/planetplus/home/responsible/presentFans.json").header({"content-type":"application/json",token:i.$user&&i.$user.token}).query({fanActivityItemId:s,phoneNum:o}).config({loading:!0}).proxyhost("fansclub").end().then((function(i){if(t.inputValue===o){var s=i.body,r=s.data,c=r.presentFanModels,u=void 0===c?[]:c,h=r.signInFanModels,l=void 0===h?[]:h,p=r.commentFanModels,f=void 0===p?[]:p,d=s.success,m=s.alertMsg;if(d){var v=[];v="comment"===n?f:"sign"===n?l:u,t.listSource=v,t.current=50;var y={};o||(y={allCount:u.reduce(a,0),signCount:l.reduce(a,0),commentCount:f.reduce(a,0)}),t.setData(e({},y,{list:v.slice(0,50),activeTab:n,showExport:!!u.length}))}else t.toast(m)}})).catch((function(e){t.reportError(e)}))},onOpenComment:function(t){var e=this,n=t.currentTarget.dataset,a=n.userid,s=n.name,o=n.img,r=this.fanActivityItemId;this.setData({toastUserName:s,toastImg:o}),i.request().get("/api/planetplus/home/responsible/presentFans/comment.json").header({"content-type":"application/json",token:i.$user&&i.$user.token}).query({fanActivityItemId:r,userId:a}).proxyhost("fansclub").end().then((function(t){var n=t.body,i=n.data,a=n.success,s=n.alertMsg;e.setData({toastScore:i.score,toastContent:i.content},(function(){a?e.setData({showComment:!0}):e.toast(s)}))}))},onCloseComment:function(){this.setData({showComment:!1})},switchTab:function(t){var e=t.target.dataset.tab;this.fetchData(e)},onInput:function(e){var n="object"===t(e.detail)?e.detail.value:e.detail,i=!n.length;this.setData({isSearchBoxEmpty:i}),this.inputValue=n,n&&this.onSearch()},onClear:function(t){this.setData({searchText:"",isSearchBoxEmpty:!0,list:[]}),this.inputValue="",this.fetchData()},onBlur:function(){var t=this.data.list,e=void 0===t?[]:t;this.inputValue||(e=this.listSource.slice(0,50),this.current=50),this.setData({isSearching:!1,list:e})},onFocus:function(){this.inputValue?(this.setData({isSearching:!0}),this.fetchData()):this.setData({isSearching:!0,list:[]})},onConfirm:function(t){this.onInput(t)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/attendance.js'});require("pages/fansClub/pages/activity/attendance.js");$gwx29_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_1 || [];
function gz$gwx29_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'活动详情'])
Z([3,'activity'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'activity']],[3,'imageURL']],[3,'); '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'padding-bottom: 60rpx;'],[1,'']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'activity']],[3,'score']]]])
Z([[6],[[7],[3,'activity']],[3,'specialLabel']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_1=true;
var x=['./pages/fansClub/pages/activity/detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_1_1()
var oX=e_[x[0]].j
var lY=_n('fans-navigation')
_rz(z,lY,'navigationText',0,e,s,gg)
_(r,lY)
var aZ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,4,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(r,aZ)
_ic(x[1],e_,x[0],e,s,r,gg);
oX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/detail.wxml'] = [$gwx29_XC_1, './pages/fansClub/pages/activity/detail.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/detail.wxml'] = $gwx29_XC_1( './pages/fansClub/pages/activity/detail.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/detail.js";define("pages/fansClub/pages/activity/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),i={0:"enroll",1:"view",2:"end",3:"end"},e=0,a=3,s=4;t.MoviePage({data:{activity:{},userId:null,time:{day:"0",hour:"00",min:"00",sec:"00"}},val_cid:"c_movie_f6dqv0k1",onLoad:function(t){wx.hideShareMenu();var i=t.activityId;this.activityId=i,this.stats("view","b_movie_w9wi0uoz_mv",{FanActivityID:this.activityId})},onShow:function(){var i=this,e=(t.getUser()||{}).userId;e&&this.setData({userId:e},(function(){i.fetchActivityDetail()}))},onShareAppMessage:function(){var t=this.data.activity;return this.stats("b_movie_kcwe8j3j_mc",{FanActivityID:this.activityId}),{title:t.name||"活动详情",path:"/pages/fansClub/pages/activity/detail?activityId="+this.activityId}},onEnroll:function(i){var e=this.data.activity,a=void 0;i&&this.collectFormId(i),"enroll"===e.status?(this.stats("b_movie_8pzftcez_mc",{FanActivityID:this.activityId}),a="/pages/fansClub/pages/activity/enroll-session?activityId="+this.activityId):"view"===e.status&&e.fanActivityItemId&&(a="/pages/fansClub/pages/activity/enroll-result?fanActivityItemId="+e.fanActivityItemId),a&&t.goto(a)},fetchActivityDetail:function(){var n=this,o=this.activityId;t.request().header({"content-type":"application/json",token:t.$user&&t.$user.token}).get("/api/planetplus/activity/details.json").query({fanActivityId:o}).proxyhost("fansclub").end().then((function(o){var c=o.body,r=c.success,l=c.data;if(r){var v=l.signUpStatus,h=l.remainTimeVO,u=l.onlineStatus,m=l.score,d=l.specialLabel;m=m&&m.split("\n"),d=d&&d.split("\n"),l.score=m,l.specialLabel=d,l.status=i[v],l.mode=u!=e?u:h.moreThan48?a:s,l.mode===s&&h.milliSecondTime>0&&(n.showRemainTime(h.milliSecondTime),n.countDownNow(h.milliSecondTime)),l.imageURL=t.img(l.imageURL,{w:750,h:320}),n.setData({activity:l})}}))},showRemainTime:function(t){var i={day:"",hour:"00",min:"00",sec:"00"};(t=Math.floor(t/1e3))>0&&(i.sec=(i.sec+t%60).substr(-2),i.min=(i.min+Math.floor((t-i.sec)/60)%60).substr(-2),i.hour=(i.hour+Math.floor((t-60*i.min-i.sec)/60/60)).substr(-2)),this.setData({time:i})},countDownNow:function(t){var i=this;this.timer&&clearInterval(this.timer),this.timer=setInterval((function(){t<1e3&&(clearInterval(i.timer),i.fetchActivityDetail()),t-=1e3,i.showRemainTime(t)}),1e3)},onUnload:function(){this.timer&&clearInterval(this.timer)},goback:function(){t.pages().length>1?t.goto(-1):t.goto("/pages/fansClub/pages/activity/list",!0)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/detail.js'});require("pages/fansClub/pages/activity/detail.js");$gwx29_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_2 || [];
function gz$gwx29_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity'])
Z([[9],[[9],[[10],[[7],[3,'activity']]],[[8],'infoType',[1,'result']]],[[8],'infos',[[4],[[5],[[5],[[5],[[5],[[6],[[7],[3,'activity']],[3,'cityName']]],[[6],[[7],[3,'activity']],[3,'cinemaName']]],[[6],[[7],[3,'activity']],[3,'showTime']]],[[6],[[7],[3,'activity']],[3,'phoneNum']]]]]])
Z([3,'activity-main'])
Z([[7],[3,'tasks']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'buttonStatusDesc']])
Z([[7],[3,'showQR']])
Z([[7],[3,'showComment']])
Z([3,'confirm-class'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_2=true;
var x=['./pages/fansClub/pages/activity/enroll-result.wxml','./tpl/enroll.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_2_1()
var o4=e_[x[0]].i
var x5=e_[x[0]].j
_ai(o4,x[1],e_,x[0],1,1)
var c8=_n('view')
_rz(z,c8,'class',0,e,s,gg)
var h9=_v()
_(c8,h9)
var o0=_oz(z,2,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],1,113)
var lCB=_v()
_(c8,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_v()
_(bGB,xIB)
if(_oz(z,5,eFB,tEB,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
return bGB
}
lCB.wxXCkey=2
_2z(z,3,aDB,e,s,gg,lCB,'item','index','index')
_(r,c8)
var o6=_v()
_(r,o6)
if(_oz(z,6,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(r,f7)
if(_oz(z,7,e,s,gg)){f7.wxVkey=1
}
var oJB=_n('fans-modal')
_rz(z,oJB,'confirmClass',8,e,s,gg)
_(r,oJB)
_ic(x[2],e_,x[0],e,s,r,gg);
o6.wxXCkey=1
f7.wxXCkey=1
o4.pop()
x5.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/enroll-result.wxml'] = [$gwx29_XC_2, './pages/fansClub/pages/activity/enroll-result.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/enroll-result.wxml'] = $gwx29_XC_2( './pages/fansClub/pages/activity/enroll-result.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/enroll-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/enroll-result.js";define("pages/fansClub/pages/activity/enroll-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(){var t=this;this.stats("b_movie_onap473k_mc",{FanActivityID:this.activityId});a.showModal({cancelText:"暂不取消",confirmText:"确认取消",onConfirm:function(){var e=t.data.activity.fanActivityItemId;i.request().post("/api/planetplus/home/participate/task/signup/cancel.json").header({"content-type":"application/x-www-form-urlencoded",token:i.$user&&i.$user.token}).proxyhost("fansclub").send({fanActivityItemId:e}).end().then((function(e){var a=e.body,n=a.success,s=a.alertMsg;n?(t.toast("取消成功"),t.isCancel=!0,setTimeout((function(){i.goto("/pages/fansClub/pages/activity/list",!0)}),1e3)):t.toast(s)})).catch((function(e){t.reportError({message:"取消报名失败",error:{message:e.message,stack:e.stack}})}))}})}function e(){this.stats("b_movie_12z5g4lg_mc",{FanActivityID:this.activityId});var t=this.fanActivityItemId,e="https://iwx.maoyan.com/qr?text="+i.getUser().userId+"_"+t;this.setData({showQR:!0,qrURL:e})}var i=getApp(),a=require("../tpl/modal/modal"),n={102:"pending",104:"finished",106:"fail",108:"succeed",112:"pending",114:"finished",122:"pending",124:"finished",132:"pending",134:"finished",142:"pending",144:"finished"},s={100:"enroll",110:"buy_ticket",120:"sign",130:"comment",140:"group"},o={110112:"b_movie_vozi55ej_mc",140144:"b_movie_28jsxntm_mc"},c={enroll_pending:t,enroll_succeed:t,enroll_fail:function(){i.goto("/pages/fansClub/pages/activity/list")},sign_pending:e,sign_finished:e,comment_pending:function(){if("finished"===this.data.comment_task.status)this.setData({showComment:!0});else{this.stats("b_movie_jzt9x36n_mc",{FanActivityID:this.activityId});var t=this.data.comment_task.path;wx.navigateTo({url:t})}},comment_finished:function(){this.setData({showComment:!0})}};i.MoviePage({data:{navBar:{title:"报名结果",activity:{}},navTasks:{110112:"buy_ticket_pending",110114:"buy_ticket_finished",140144:"join_group_finished"},showQR:!1,qrURL:"",showComment:!1,walletAppId:"wxdbb4c5f1b8ee7da1"},val_cid:"c_movie_r6vassjy",onLoad:function(t){var e=t.fanActivityItemId;this.fanActivityItemId=e},onShow:function(){this.fanActivityItemId&&this.fetchData(!0)},onUnload:function(){if(!this.isCancel){var t=getCurrentPages();t.length<2?wx.reLaunch({url:"/pages/fansClub/pages/activity/list"}):"pages/fansClub/pages/activity/enroll-session"===t[t.length-2].route&&wx.navigateBack()}},onCloseQR:function(){this.fetchData(),this.setData({showQR:!1})},onCloseComment:function(){this.fetchData(),this.setData({showComment:!1})},onTap:function(t){var e=t.detail.target.dataset.item,i=e.type,a=e.status,n=c[i+"_"+a];n&&n.call(this),this.collectFormId(t)},navTo:function(t){var e=t.detail.target.dataset.item,i=e.path,a=e.info;o[a]&&this.stats(o[a],{FanActivityID:this.activityId}),wx.navigateTo({url:i})},fetchData:function(t){var e=this,a=this.fanActivityItemId;i.request().get("/api/planetplus/home/participate/task/result.json").header({"content-type":"application/json",token:i.$user&&i.$user.token}).proxyhost("fansclub").query({fanActivityItemId:a}).end().then((function(a){var o=a.body,c=o.success,r=o.data,h=o.alertMsg;if(c){var m,u={},d=[],l={};Object.keys(r).forEach((function(t){"buttonInfoVOList"!==t&&(u[t]=r[t])})),e.activityId=u.fanActivityId,t&&e.stats("view","b_movie_7us0ongl_mv",{FanActivityID:e.activityId}),u.imageURL=i.img(u.imageURL,240,336),u.showTime=u.showEndTime?u.showTime+"～"+u.showEndTime:u.showTime,r.buttonInfoVOList.forEach((function(t){var e=t.title,i=t.desc,a=t.buttonStatus,o=t.buttonStatusDesc,c=t.roleTaskStatus,r=t.roleTaskType,h=t.link,m=t.movieComment;d.push({title:e,desc:i,buttonStatus:a,buttonStatusDesc:o,type:s[r],status:n[c],info:""+r+c,path:h,movieComment:m}),130===r&&(l=d[d.length-1])})),m=i.getUser().wxUserInfo.userInfo.avatarUrl,e.setData({activity:u,tasks:d,comment_task:l,toastImg:m})}else e.toast(h)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/enroll-result.js'});require("pages/fansClub/pages/activity/enroll-result.js");$gwx29_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_3 || [];
function gz$gwx29_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'type',[[6],[[7],[3,'activity']],[3,'type']]],[[8],'typeDesc',[[6],[[7],[3,'activity']],[3,'typeDesc']]]],[[8],'name',[[6],[[7],[3,'activity']],[3,'name']]]],[[8],'imageURL',[[6],[[7],[3,'activity']],[3,'imageURL']]]],[[8],'infoType',[1,'enroll']]],[[8],'infos',[[4],[[5],[[5],[[5],[[7],[3,'cityName']]],[[7],[3,'cinemaName']]],[[7],[3,'showName']]]]]])
Z([3,'activity-main'])
Z([3,'onNext'])
Z([3,'true'])
Z([3,'activity-form'])
Z([3,'onSelectChange'])
Z([3,'activity-form-control'])
Z([3,'城市'])
Z([3,'city'])
Z([3,'node-class'])
Z([3,'cityName'])
Z([3,'cityId'])
Z([[7],[3,'infos']])
Z([[7],[3,'cityId']])
Z(z[6])
Z(z[7])
Z([3,'影院'])
Z([3,'cinema'])
Z(z[10])
Z([3,'cinemaName'])
Z([3,'cinemaId'])
Z([[6],[[6],[[7],[3,'infos']],[[7],[3,'city']]],[3,'cinemaInfos']])
Z([[7],[3,'cinemaId']])
Z(z[6])
Z(z[7])
Z([3,'场次'])
Z([3,'show'])
Z(z[10])
Z([3,'showTime'])
Z([3,'fanActivityItmeId'])
Z([[6],[[6],[[6],[[6],[[7],[3,'infos']],[[7],[3,'city']]],[3,'cinemaInfos']],[[7],[3,'cinema']]],[3,'showInfos']])
Z([[7],[3,'showId']])
Z([[10],[[7],[3,'MobileConfirm']]])
Z([3,'mobile-confirm'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_3=true;
var x=['./pages/fansClub/pages/activity/enroll-session.wxml','./tpl/enroll.wxml','../../../../tpl/mobile-confirm.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_3_1()
var cLB=e_[x[0]].i
var hMB=e_[x[0]].j
_ai(cLB,x[1],e_,x[0],1,1)
var oNB=_n('view')
_rz(z,oNB,'class',0,e,s,gg)
var cOB=_v()
_(oNB,cOB)
var oPB=_oz(z,2,e,s,gg)
var lQB=_gd(x[0],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[0],1,69)
var tSB=_mz(z,'form',['bindsubmit',3,'reportSubmit',1],[],e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',5,e,s,gg)
var bUB=_mz(z,'select-group',['catch:change',6,'containerClass',1,'label',2,'name',3,'nodeClass',4,'sLabel',5,'sValue',6,'source',7,'value',8],[],e,s,gg)
_(eTB,bUB)
var oVB=_mz(z,'select-group',['catch:change',15,'containerClass',1,'label',2,'name',3,'nodeClass',4,'sLabel',5,'sValue',6,'source',7,'value',8],[],e,s,gg)
_(eTB,oVB)
var xWB=_mz(z,'select-group',['catch:change',24,'containerClass',1,'label',2,'name',3,'nodeClass',4,'sLabel',5,'sValue',6,'source',7,'value',8],[],e,s,gg)
_(eTB,xWB)
_(tSB,eTB)
_(oNB,tSB)
_(r,oNB)
_ai(cLB,x[2],e_,x[0],1,1366)
var oXB=_v()
_(r,oXB)
var fYB=_oz(z,34,e,s,gg)
var cZB=_gd(x[0],fYB,e_,d_)
if(cZB){
var h1B=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
oXB.wxXCkey=3
cZB(h1B,h1B,oXB,gg)
gg.f=cur_globalf
}
else _w(fYB,x[0],1,1429)
_ic(x[3],e_,x[0],e,s,r,gg);
cLB.pop()
cLB.pop()
hMB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/enroll-session.wxml'] = [$gwx29_XC_3, './pages/fansClub/pages/activity/enroll-session.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/enroll-session.wxml'] = $gwx29_XC_3( './pages/fansClub/pages/activity/enroll-session.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/enroll-session";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/enroll-session.js";define("pages/fansClub/pages/activity/enroll-session.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n])}return t},i=getApp(),e=require("../../../../tpl/mobile-confirm"),n=0,o=0;i.MoviePage({needMobile:!0,data:{navBar:{title:"活动报名"},needMobile:!1,showMobileInput:!1},val_cid:"c_movie_s4lfhz4l",onLoad:function(t){var n=i.store.get("activity")||{activity:{}},o=t.activityId,a=n.activity;this.mobileConfirm=new e({page:this}),this.activityId=o,this.stats("view","b_movie_d65d965q_mv",{FanActivityID:this.activityId}),i.getUser().mobile||this.setData({needMobile:!0}),a.id&&a.id===o?(delete n.limit,this.setData(n)):this.fetchActivity()},onUnload:function(){this.setData({showMobileInput:!1})},fetchActivity:function(){var e=this;i.request().header({"content-type":"application/json",token:i.$user&&i.$user.token}).get("/api/planetplus/activity/signup.json").query({fanActivityId:this.activityId}).proxyhost("fansclub").end().then((function(n){var o=n.body,a=o.success,s=o.data;if(a){var c=Object.assign({},s),r=s.infos,h={city:0,cinema:0,show:0};delete c.infos,c.imageURL=i.img(c.imageURL,240,336);var m=r[0];if(m){h.cityName=m.cityName,h.cityId=m.cityId;var u=m.cinemaInfos[0];if(u){h.cinemaId=u.cinemaId,h.cinemaName=u.cinemaName;var f=u.showInfos.map((function(i){return t({},i,{showTime:i.showEndTime?i.showTime+"～"+i.showEndTime:i.showTime,showEndTime:null})}));u.showInfos=f;var v=f[0];v&&(h.showId=v.fanActivityItmeId,h.showName=v.showTime)}}e.setData(t({activity:c,infos:r},h))}}))},onSelectChange:function(t){var i=this,e=t.detail,n=e.index,o=e.name,a=e.value,s=e.label,c={};c[o]=n,c[o+"Name"]=s,c[o+"Id"]=a,"city"===o?Object.assign(c,this._getCinemaAndShow(n)):"cinema"===o&&Object.assign(c,this._getShow(this.data.city,n)),this.setData(c,(function(){return console.log(i.data)}))},_getCinemaAndShow:function(t){var i={};i.cinema=n;var e=this.data.infos[t].cinemaInfos[i.cinema],o=e.cinemaName,a=e.cinemaId;i.cinemaName=o,i.cinemaId=a;var s=this._getShow(t,i.cinema);return Object.assign(i,s)},_getShow:function(i,e){var n={};n.show=o;var a=this.data.infos[i].cinemaInfos[e].showInfos.map((function(i){return t({},i,{showTime:i.showEndTime?i.showTime+"～"+i.showEndTime:i.showTime,showEndTime:null})}));this.data.infos[i].cinemaInfos[e].showInfos=a;var s=a[n.show],c=s.showTime,r=s.fanActivityItmeId;return n.showName=c,n.showId=r,n},onNext:function(){var e=this.data,n=e.infos,o=e.city,a=e.cinema,s=e.show,c=n[o].cinemaInfos[a].showInfos[s].perLimitNum;this.stats("b_movie_t070frc1_mc",{FanActivityID:this.activityId}),i.store.set("activity",t({},this.data,{limit:c})),i.goto("/pages/fansClub/pages/activity/enroll-submit")},onGetPhoneNumber:function(t){var e=this;return function(t){return function(){var i=t.apply(this,arguments);return new Promise((function(t,e){return function n(o,a){try{var s=i[o](a),c=s.value}catch(t){return void e(t)}if(!s.done)return Promise.resolve(c).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(c)}("next")}))}}(regeneratorRuntime.mark((function n(){return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:e.setMetric("getPhoneNumber",1,{type:"enroll-session"}),i.bindPhoneNumber(t).then((function(t){var i=t.mobile;if(!t.success||!i)throw new Error(message);e.onNext()})).catch((function(t){e.toast("绑定手机号失败"),e.reportError(t)}));case 2:case"end":return n.stop()}}),n,e)})))()},checkMobile:function(t){this.mobileConfirm&&this.mobileConfirm.checkMobile(t)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/enroll-session.js'});require("pages/fansClub/pages/activity/enroll-session.js");$gwx29_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_4 || [];
function gz$gwx29_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity'])
Z([[9],[[9],[[10],[[7],[3,'activity']]],[[8],'infoType',[1,'enroll']]],[[8],'infos',[[4],[[5],[[5],[[5],[[7],[3,'cityName']]],[[7],[3,'cinemaName']]],[[7],[3,'showName']]]]]])
Z([3,'activity-main'])
Z([3,'onSubmit'])
Z([3,'activity-form'])
Z([3,'activity-form-control'])
Z([3,'报名名额'])
Z([[7],[3,'limit']])
Z([3,'1'])
Z([3,'seatNum'])
Z([[7],[3,'seatNum']])
Z(z[5])
Z([3,'联系方式'])
Z([3,'11'])
Z([3,'phoneNum'])
Z([3,'请输入手机号'])
Z([3,'12rpx'])
Z([[7],[3,'requirePhone']])
Z([3,'activity-form-input'])
Z([3,'必填'])
Z([3,'number'])
Z([[7],[3,'phoneNum']])
Z(z[5])
Z([3,'微信昵称'])
Z([3,'nickName'])
Z([3,'请输入昵称'])
Z(z[16])
Z([[7],[3,'requireNickName']])
Z(z[18])
Z(z[19])
Z([[7],[3,'nickName']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_4=true;
var x=['./pages/fansClub/pages/activity/enroll-submit.wxml','./tpl/enroll.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_4_1()
var c3B=e_[x[0]].i
var o4B=e_[x[0]].j
_ai(c3B,x[1],e_,x[0],1,1)
var l5B=_n('view')
_rz(z,l5B,'class',0,e,s,gg)
var a6B=_v()
_(l5B,a6B)
var t7B=_oz(z,2,e,s,gg)
var e8B=_gd(x[0],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[0],1,69)
var o0B=_mz(z,'form',['reportSubmit',-1,'bindsubmit',3],[],e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',4,e,s,gg)
var oBC=_mz(z,'stepper',['containerClass',5,'label',1,'max',2,'min',3,'name',4,'value',5],[],e,s,gg)
_(xAC,oBC)
var fCC=_mz(z,'my-input',['clearable',-1,'containerClass',11,'label',1,'maxlength',2,'name',3,'placeholder',4,'radius',5,'required',6,'surfaceClass',7,'tip',8,'type',9,'value',10],[],e,s,gg)
_(xAC,fCC)
var cDC=_mz(z,'my-input',['clearable',-1,'containerClass',22,'label',1,'name',2,'placeholder',3,'radius',4,'required',5,'surfaceClass',6,'tip',7,'value',8],[],e,s,gg)
_(xAC,cDC)
_(o0B,xAC)
_(l5B,o0B)
_(r,l5B)
_ic(x[2],e_,x[0],e,s,r,gg);
c3B.pop()
o4B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/enroll-submit.wxml'] = [$gwx29_XC_4, './pages/fansClub/pages/activity/enroll-submit.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/enroll-submit.wxml'] = $gwx29_XC_4( './pages/fansClub/pages/activity/enroll-submit.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/enroll-submit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/enroll-submit.js";define("pages/fansClub/pages/activity/enroll-submit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{seatNum:1,phoneNum:null,reason:"",limit:null,requirePhone:!1,requireReason:!1,requireNickName:!1,nickName:null},val_cid:"c_movie_6bs3ylx7",onLoad:function(){var e=t.store.get("activity"),i=t.getUser().mobile,s=t.getUser().wxUserInfo.userInfo.nickName;this.setData({nickName:s}),i&&(e.phoneNum=i),this.setData(e,this.stats("view","b_movie_e2dwom47_mv",{FanActivityID:e.activity.id})),this["subscribe_"+this.data.showId]=!1,this["enroll_"+this.data.showId]=!1,this["fail_"+this.data.showId]=!1},onSubmit:function(t){var e=t.detail.value,i=e.seatNum,s=e.phoneNum,a=e.reason,o=e.nickName,r="",n={requirePhone:!1,requireReason:!1,requireNickName:!1};if(s?/^1[0-9]{10}$/.test(s)||(r="手机号不正确",/(\d{3})(\*{4})(\d{4})/.test(s)||/(\d{3})(\*{6})(\d{2})/.test(s)?r="":n.requirePhone=!0):(r="请输入手机号",n.requirePhone=!0),o||(r=n.requirePhone?r+"和微信昵称":"请输入微信昵称",n.requireNickName=!0),a||(r=n.requirePhone||n.requireNickName?r+"和报名理由":"请输入报名理由",n.requireReason=!0),r)this.toast(r),this.setData(n);else{var d=this.data,u=d.activity,h=d.showId;this.submitEnroll({fanActivityId:u.id,fanActivityItemId:h,seatNum:i,phoneNum:s,reason:a,nickName:o})}this.stats("b_movie_dt29q66y_mc",{FanActivityID:this.data.activity.id}),this.collectFormId(t)},submitEnroll:function(e){var i=this;t.request().header({"content-type":"application/x-www-form-urlencoded",token:t.$user&&t.$user.token}).post("/api/planetplus/activity/post/signup.json").send(e).proxyhost("fansclub").end().then((function(s){var a=s.body,o=a.success,r=a.alertMsg;o?(t.store.remove("activity"),i["subscribe_"+i.data.showId]&&wx.redirectTo({url:"/pages/fansClub/pages/activity/enroll-result?fanActivityItemId="+e.fanActivityItemId}),i["enroll_"+i.data.showId]=!0):(i.alertMsg=r,i["subscribe_"+i.data.showId]&&i.toast(r),i["fail_"+i.data.showId]=!0)})).catch((function(t){i.reportError(t)}))},showSubscription:function(){var t=this,e=this.data.showId;return this.requestSubscribeMessage({tpls:["ACaE_SUK92iR1zaatZADEp1_tXuQ8k7Gwc9s8LJsuHM"],biz:this.SM_BIZ_ENUM.ORDER,scene:e,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(){})).then((function(){t["enroll_"+t.data.showId]&&wx.redirectTo({url:"/pages/fansClub/pages/activity/enroll-result?fanActivityItemId="+t.data.showId})||t["fail_"+t.data.showId]&&t.toast(""+t.alertMsg),t["subscribe_"+t.data.showId]=!0}))},onUnload:function(){delete this["subscribe_"+this.data.showId],delete this["enroll_"+this.data.showId],delete this["fail_"+this.data.showId]}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/enroll-submit.js'});require("pages/fansClub/pages/activity/enroll-submit.js");$gwx29_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_5 || [];
function gz$gwx29_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-card'])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'gotoDetail'],[1,'goToLogin']])
Z([3,'out-card'])
Z([a,[3,'/pages/fansClub/pages/activity/detail?activityId\x3d'],[[7],[3,'id']]])
Z([3,'b_movie_3up8x9mh_mc'])
Z([[9],[[8],'custom',[[8],'activity_id',[[7],[3,'id']]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'submit'])
Z([3,'card'])
Z([[2,'!'],[[2,'!'],[[7],[3,'score']]]])
Z([[7],[3,'specialLabel']])
Z([3,'nav'])
Z([3,'猫眼影迷会'])
Z([[2,'&&'],[[7],[3,'city']],[[6],[[7],[3,'city']],[3,'nm']]])
Z([[2,'!'],[[7],[3,'isSupport']]])
Z(z[12])
Z([[9],[[9],[[9],[[8],'isShowCityErrorPage',[[7],[3,'isShowCityErrorPage']]],[[8],'isShowOpenLocationAlertMoal',[[7],[3,'isShowOpenLocationAlertMoal']]]],[[8],'isShowUseLocationCityConfirmModal',[[7],[3,'isShowUseLocationCityConfirmModal']]]],[[8],'locationCity',[[7],[3,'locationCity']]]])
Z([3,'city-error'])
Z(z[15])
Z([3,'city-error-modal'])
Z([3,'collectFormId'])
Z([[6],[[7],[3,'activityList']],[3,'length']])
Z([3,'list'])
Z([[2,'!'],[[7],[3,'isCurrentCity']]])
Z([[7],[3,'activityList']])
Z(z[3][2])
Z([[7],[3,'item']])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'index',[[7],[3,'index']]]])
Z(z[0])
Z([[7],[3,'isIphoneX']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_5=true;
var x=['./pages/fansClub/pages/activity/list.wxml','/tpl/search/_search-bar.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["activity-card"]=function(e,s,r,gg){
var z=gz$gwx29_XC_5_1()
var b=x[0]+':activity-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/activity/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'button',['bindtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'formType',5],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_5_1()
var oFC=e_[x[0]].i
var cGC=e_[x[0]].j
_ai(oFC,x[1],e_,x[0],1,1)
var lIC=_mz(z,'fans-navigation',['class',10,'navigationText',1],[],e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,12,e,s,gg)){aJC.wxVkey=1
}
aJC.wxXCkey=1
_(r,lIC)
var oHC=_v()
_(r,oHC)
if(_oz(z,13,e,s,gg)){oHC.wxVkey=1
var tKC=_v()
_(oHC,tKC)
if(_oz(z,14,e,s,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
}
var eLC=_v()
_(r,eLC)
var bMC=_oz(z,16,e,s,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],1,1937)
var oPC=_v()
_(r,oPC)
var fQC=_oz(z,18,e,s,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],1,2073)
var oTC=_mz(z,'form',['reportSubmit',-1,'bindsubmit',19],[],e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,20,e,s,gg)){cUC.wxVkey=1
var oVC=_n('view')
_rz(z,oVC,'class',21,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,22,e,s,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_v()
_(o2C,o4C)
if(_oz(z,25,b1C,eZC,gg)){o4C.wxVkey=1
var f5C=_v()
_(o4C,f5C)
var c6C=_oz(z,27,b1C,eZC,gg)
var h7C=_gd(x[0],c6C,e_,d_)
if(h7C){
var o8C=_1z(z,26,b1C,eZC,gg) || {}
var cur_globalf=gg.f
f5C.wxXCkey=3
h7C(o8C,o8C,f5C,gg)
gg.f=cur_globalf
}
else _w(c6C,x[0],1,2556)
}
o4C.wxXCkey=1
return o2C
}
aXC.wxXCkey=2
_2z(z,23,tYC,e,s,gg,aXC,'item','index','{{ id }}')
lWC.wxXCkey=1
_(cUC,oVC)
}
else{cUC.wxVkey=2
}
cUC.wxXCkey=1
_(r,oTC)
var c9C=_n('fans-tabbar')
_rz(z,c9C,'isIphoneX',28,e,s,gg)
_(r,c9C)
_ic(x[2],e_,x[0],e,s,r,gg);
oHC.wxXCkey=1
oFC.pop()
cGC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/list.wxml'] = [$gwx29_XC_5, './pages/fansClub/pages/activity/list.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/list.wxml'] = $gwx29_XC_5( './pages/fansClub/pages/activity/list.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/list.js";define("pages/fansClub/pages/activity/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a])}return t},i=require("../../../../tpl/search/_search-bar"),e=getApp(),a=t({},i,{pagination:{offset:0,limit:10,hasMore:!0},data:t({},i.data,{activityList:[],hasMore:!0,isSupport:!0}),val_cid:"c_movie_yivtogn3",onLoad:function(t){this.initCity(t)},onShow:function(){var t=this.data.city,i=(e.models.location.get()||{}).city;i&&this.setCity(i),this.pagination&&this.getActivityList(this.pagination.offset),t&&t.id!==i.id&&wx.pageScrollTo({scrollTop:0})},onReady:function(){var t=e.$systemInfo;t&&t.version&&(t.version.match(/^(\d+)\./)[1]<7||"function"!=typeof wx.getMenuButtonBoundingClientRect)&&this.setData({isSupport:!1})},loginRefresh:function(){this.getActivityList()},getActivityList:function(){var t=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return e.request().get("/api/planetplus/activity/list.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).query({offset:i,limit:this.pagination.limit,cityId:e.getPropSafely("$location.city.id",e,1)}).proxyhost("fansclub").end().then((function(t){return t.body})).then((function(a){wx.stopPullDownRefresh();var n=a.success,o=a.data,s=a.pagination,r=a.alertMsg;if(t.pagination=s||t.pagination,n){var c={hasMore:s.hasMore};if(o.fanActivityDetailVOS.forEach((function(t){t.score=t.score&&t.score.split("\n"),t.specialLabel=t.specialLabel&&t.specialLabel.split("\n").slice(0,3),t.imageURL=e.img(t.imageURL,{w:678,h:290})})),0===s.offset)c.activityList=o.fanActivityDetailVOS;else{var l=t.data.activityList,f=void 0;o.fanActivityDetailVOS.forEach((function(t,e){l.some((function(i,e){return f=e,i&&i.id===t.id}))&&(c["activityList["+f+"]"]=null),c["activityList["+(i+e)+"]"]=t}))}c.isCurrentCity=o.currentCity,c.message=o.activityLackMessage,r&&t.toast(r),t.setData(c)}})).catch((function(i){wx.stopPullDownRefresh(),t.reportError({message:"[getActivityList error]",error:{message:i.message,stack:i.stack}})}))},gotoDetail:function(t){var i=t.currentTarget.dataset.url;i&&e.goto(i)},onPullDownRefresh:function(){this.pagination.offset=0,this.pagination.hasMore=!0,this.getActivityList()},onReachBottom:function(){this.data.hasMore&&this.getActivityList(this.pagination.offset+this.pagination.limit)}});e.MoviePage(a)}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/list.js'});require("pages/fansClub/pages/activity/list.js");$gwx29_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_6 || [];
function gz$gwx29_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign'])
Z([[2,'==='],[[6],[[7],[3,'history']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,0]])
Z([3,'sign-result'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_6=true;
var x=['./pages/fansClub/pages/activity/sign.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_6_1()
var lAD=e_[x[0]].j
var aBD=_n('view')
_rz(z,aBD,'class',0,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,1,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,2,e,s,gg)){eDD.wxVkey=1
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(r,aBD)
var bED=_n('fans-modal')
_rz(z,bED,'modalContentClass',3,e,s,gg)
_(r,bED)
_ic(x[1],e_,x[0],e,s,r,gg);
lAD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/sign.wxml'] = [$gwx29_XC_6, './pages/fansClub/pages/activity/sign.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/sign.wxml'] = $gwx29_XC_6( './pages/fansClub/pages/activity/sign.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/sign";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/sign.js";define("pages/fansClub/pages/activity/sign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var n=[],s=!0,o=!1,r=void 0;try{for(var i,a=t[Symbol.iterator]();!(s=(i=a.next()).done)&&(n.push(i.value),!e||n.length!==e);s=!0);}catch(t){o=!0,r=t}finally{try{!s&&a.return&&a.return()}finally{if(o)throw r}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=getApp(),n=require("../tpl/modal/modal"),s={0:"fail",1:"success"};e.MoviePage({data:{navBar:{title:"签到"},history:[],signResult:{}},onLoad:function(t){this.fanActivityItemId=t.fanActivityItemId},onShow:function(){var t=this.fanActivityItemId;t&&this.fetchData(t)},onScanQrcode:function(t){var e=this;wx.scanCode({success:function(t){var n=t.result;e.submitSign(n)},fail:function(t){t&&"scanCode:fail cancel"===t.errMsg||e.showError("签到码错误")}}),this.collectFormId(t)},submitSign:function(o){var r=this,i=o.split("_"),a=t(i,2),c=a[0],u=a[1];return c&&u?u!==this.fanActivityItemId?void this.showError("非本场次活动签到码"):void e.request().post("/api/planetplus/home/responsible/signIn.json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).send({signInUserId:c,fanActivityItemId:u}).proxyhost("fansclub").end().then((function(t){var e=t.body,o=e.success,i=e.data,a=e.alertMsg,c=i.phoneNumber,u=i.statusDesc,l=i.status,h=i.seatNum,f=i.userName,d={status:s[l]};o&&"success"===s[l]?(d.title=""+u+h+"人",d.phoneNumber=c,d.userName=f):(d.title="签到失败",d.reason=u),r.setData({signResult:d},(function(){n.showModal({showCancel:!1,confirmText:"确定"})})),a&&r.toast(a)})).catch((function(){r.toast("签到失败")})):void this.showError("签到码错误")},showError:function(t){this.setData({signResult:{title:"签到失败",reason:t,status:"fail"}},(function(){n.showModal({showCancel:!1,confirmText:"确定"})}))},fetchData:function(t){var n=this;e.request().get("/api/planetplus/home/responsible/signInHistory.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).query({fanActivityItemId:t}).proxyhost("fansclub").end().then((function(t){var e=t.body,s=e.success,o=e.data,r=e.alertMsg;s?n.setData({history:o}):r&&n.toast(r)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/sign.js'});require("pages/fansClub/pages/activity/sign.js");$gwx29_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_7 || [];
function gz$gwx29_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'export-modal-content'])
Z([3,'onInputEmail'])
Z([3,'input-container'])
Z([3,'请输入邮箱'])
Z([[7],[3,'requireEmail']])
Z([3,'input-surface'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_7=true;
var x=['./pages/fansClub/pages/tpl/export/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_7_1()
var xGD=_mz(z,'fans-modal',['confirmClose',0,'modalContentClass',1],[],e,s,gg)
var oHD=_mz(z,'fans-input',['catchinput',2,'containerClass',1,'placeholder',2,'required',3,'surfaceClass',4],[],e,s,gg)
_(xGD,oHD)
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/export/index.wxml'] = [$gwx29_XC_7, './pages/fansClub/pages/tpl/export/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/export/index.wxml'] = $gwx29_XC_7( './pages/fansClub/pages/tpl/export/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/export/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/export/index.js";define("pages/fansClub/pages/tpl/export/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../modal/modal"),a=/^\w[-\w.+]*@([A-Za-z0-9][-A-Za-z0-9]+\.)+[A-Za-z]{2,14}$/;Component({properties:{type:{type:Number,value:-1},activityId:{type:Number,value:0}},data:{requireEmail:!1,email:""},methods:{onInputEmail:function(e){var t=e.detail,a=void 0===t?"":t;this.setData({email:a})},onExportUsers:function(){var o=e.page(),r=this,i=this.properties,n=i.type,s=i.activityId;t.showModal({cancelText:"取消",confirmText:"导出名单",onConfirm:function(){var i=r.data.email,p=void 0===i?"":i;p.match(a)?(r.setData({requireEmail:!1}),e.request().post("/api/planetplus/home/responsible/export.json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).send({exportType:n,fanActivityItemId:s,recipient:p}).proxyhost("fansclub").end().then((function(a){var r=a.body,i=r.success,n=r.alertMsg;i?(e.page().toast("导出成功"),t.hideModal()):o.toast(n)})).catch((function(e){return o.reportError(e)}))):(o.toast("请输入合法的邮箱地址"),r.setData({requireEmail:!0}))}})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/export/index.js'});require("pages/fansClub/pages/tpl/export/index.js");$gwx29_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_8 || [];
function gz$gwx29_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-class container'])
Z([[7],[3,'label']])
Z([[7],[3,'tip']])
Z([3,'main'])
Z([a,[3,'surface-class surface '],[[2,'?:'],[[7],[3,'required']],[1,'required'],[1,'']]])
Z([a,[3,'border-radius: '],[[7],[3,'radius']]])
Z([3,'prefix'])
Z([[7],[3,'showClear']])
Z([3,'input-btn'])
Z([3,'suffix'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_8=true;
var x=['./pages/fansClub/pages/tpl/input/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_8_1()
var cJD=_n('view')
_rz(z,cJD,'class',0,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,1,e,s,gg)){hKD.wxVkey=1
var oLD=_v()
_(hKD,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
}
var cMD=_n('view')
_rz(z,cMD,'class',3,e,s,gg)
var oND=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var aPD=_n('slot')
_rz(z,aPD,'name',6,e,s,gg)
_(oND,aPD)
var lOD=_v()
_(oND,lOD)
if(_oz(z,7,e,s,gg)){lOD.wxVkey=1
}
else{lOD.wxVkey=2
var tQD=_n('slot')
_rz(z,tQD,'name',8,e,s,gg)
_(lOD,tQD)
}
lOD.wxXCkey=1
_(cMD,oND)
var eRD=_n('slot')
_rz(z,eRD,'name',9,e,s,gg)
_(cMD,eRD)
_(cJD,cMD)
hKD.wxXCkey=1
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/input/index.wxml'] = [$gwx29_XC_8, './pages/fansClub/pages/tpl/input/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/input/index.wxml'] = $gwx29_XC_8( './pages/fansClub/pages/tpl/input/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/input/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/input/index.js";define("pages/fansClub/pages/tpl/input/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({behaviors:["wx://form-field"],externalClasses:["clear-class","container-class","input-class","label-class","surface-class","tip-class"],options:{multipleSlots:!0},properties:{adjustPosition:{type:Boolean,value:!0},clearable:{type:Boolean,value:!1},confirmHold:{type:Boolean,value:!1},confirmType:{type:String,value:"done"},cursor:{type:Number},cursorSpacing:null,disabled:{type:Boolean,value:!1},focus:{type:Boolean,value:!1},label:{type:String,value:""},maxlength:{type:Number,value:140},password:{type:Boolean,value:!1},placeholder:{type:String,value:""},placeholderStyle:{type:String,value:""},radius:{type:String,value:"0"},required:{type:Boolean,value:!1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},tip:{type:String,value:""},type:{type:String,value:"text"}},data:{showClear:!1},created:function(){this.focused=!1},methods:{onInput:function(e){var t=(e.detail||{}).value,a=void 0===t?"":t;this.triggerEvent("input",a),this.setData({value:a,showClear:this.getShowClear(a)})},onFocus:function(){this.triggerEvent("focus"),this.focused=!0,this.setData({showClear:this.getShowClear()})},onBlur:function(){this.focused=!1,this.triggerEvent("blur"),this.setData({showClear:this.getShowClear()})},getShowClear:function(e){return e=void 0===e?this.data.value:e,this.data.clearable&&this.focused&&e},onClear:function(){this.setData({value:"",showClear:this.getShowClear("")}),this.triggerEvent("input","")},onConfirm:function(){this.triggerEvent("confirm",this.data.value)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/input/index.js'});require("pages/fansClub/pages/tpl/input/index.js");$gwx29_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_9 || [];
function gz$gwx29_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
Z([3,'modal-body'])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_9=true;
var x=['./pages/fansClub/pages/tpl/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_9_1()
var oTD=_v()
_(r,oTD)
if(_oz(z,0,e,s,gg)){oTD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',1,e,s,gg)
var fWD=_n('slot')
_(xUD,fWD)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,2,e,s,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
_(oTD,xUD)
}
oTD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/modal/index.wxml'] = [$gwx29_XC_9, './pages/fansClub/pages/tpl/modal/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/modal/index.wxml'] = $gwx29_XC_9( './pages/fansClub/pages/tpl/modal/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/modal/index.js";define("pages/fansClub/pages/tpl/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=getApp();Component({onCancel:function(){},onConfirm:function(){},externalClasses:["modal-content-class","confirm-class"],data:{showModal:!1,cancelText:"删除",confirmText:"确定",showCancel:!0},properties:{confirmClose:{type:Boolean,value:!0},modalId:{type:String,value:""}},methods:{onTapCancel:function(){var o=this;this.setData({showModal:!1},(function(){"function"==typeof o.onCancel&&o.onCancel()}))},onTapConfirm:function(){var o=this,n=this.properties.confirmClose,t="function"==typeof this.onConfirm;n?this.setData({showModal:!1},(function(){t&&o.onConfirm()})):t&&this.onConfirm()},showModal:function(o){var n=o.cancelText,t=void 0===n?"":n,i=o.confirmText,a=void 0===i?"":i,e=o.onCancel,s=o.onConfirm,c=o.showCancel,l=void 0===c||c,d=o.modalId,h=void 0===d?"":d;h&&this.modalId!==h||(this.setData({showModal:!0,cancelText:t,confirmText:a,showCancel:l}),this.onCancel=e,this.onConfirm=s)},hideModal:function(o){var n=o.modalId,t=void 0===n?"":n;t&&this.modalId!==t||this.setData({showModal:!1})}},created:function(){o.on("SHOW_MODAL",this.showModal.bind(this)),o.on("HIDE_MODAL",this.hideModal.bind(this))},attached:function(){this.modalId=this.properties.modalId}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/modal/index.js'});require("pages/fansClub/pages/tpl/modal/index.js");$gwx29_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_10 || [];
function gz$gwx29_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSupport']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_10=true;
var x=['./pages/fansClub/pages/tpl/navgation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_10_1()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
var oZD=_n('slot')
_(hYD,oZD)
}
hYD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/navgation/index.wxml'] = [$gwx29_XC_10, './pages/fansClub/pages/tpl/navgation/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/navgation/index.wxml'] = $gwx29_XC_10( './pages/fansClub/pages/tpl/navgation/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/navgation/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/navgation/index.js";define("pages/fansClub/pages/tpl/navgation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{navigationText:String},data:{isSupport:!0},attached:function(){var n=t.systemInfoSync();if(!n||!n.version||n.version.match(/^(\d+)\./)[1]<7||"function"!=typeof wx.getMenuButtonBoundingClientRect)this.setData({isSupport:!1});else{var e=wx.getMenuButtonBoundingClientRect(),i=e.top,o=e.height,a=n.statusBarHeight,s=2*(i-a)+o;i<a&&(s=34+o),this.setData({navigtaionFontSize:n.fontSizeSetting,navigtaionHeight:a<20?20:a,customTabHeight:s})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/navgation/index.js'});require("pages/fansClub/pages/tpl/navgation/index.js");$gwx29_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_11 || [];
function gz$gwx29_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_11=true;
var x=['./pages/fansClub/pages/tpl/select-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/select-group/index.wxml'] = [$gwx29_XC_11, './pages/fansClub/pages/tpl/select-group/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/select-group/index.wxml'] = $gwx29_XC_11( './pages/fansClub/pages/tpl/select-group/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/select-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/select-group/index.js";define("pages/fansClub/pages/tpl/select-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e};Component({behaviors:["wx://form-field"],externalClasses:["container-class","group-class","node-class"],properties:{source:Array,sLabel:{type:String,value:"label"},sValue:{type:String,value:"value"},label:String},methods:{emitChange:function(e){this.triggerEvent("change",e)},onChange:function(e){this.setData({value:e.value}),this.emitChange(e)},onClick:function(a){var t=a.currentTarget.dataset;this.data.value!==t.value&&this.onChange(e({},t,{name:this.data.name}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/select-group/index.js'});require("pages/fansClub/pages/tpl/select-group/index.js");$gwx29_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_12 || [];
function gz$gwx29_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_12=true;
var x=['./pages/fansClub/pages/tpl/stepper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/stepper/index.wxml'] = [$gwx29_XC_12, './pages/fansClub/pages/tpl/stepper/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/stepper/index.wxml'] = $gwx29_XC_12( './pages/fansClub/pages/tpl/stepper/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/stepper/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/stepper/index.js";define("pages/fansClub/pages/tpl/stepper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({behaviors:["wx://form-field"],externalClasses:["container-class","label-class","stepper-class","plus-class","minus-class","value-class"],properties:{disabled:Boolean,label:String,min:{type:null,value:1},max:{type:null,value:2147483647},step:{type:null,value:1}},created:function(){this.setData({value:this.limitRange(this.data.value||this.data.min)})},methods:{limitRange:function(t){var a=this.data,e=a.min,s=a.max;return Math.max(Math.min(s,t),e)},onChange:function(t){if(this.data[t+"Disabled"])this.triggerEvent("overlimit",t);else{var a="minus"===t?-this.data.step:+this.data.step,e=this.limitRange(Math.round(100*(this.data.value+a))/100);this.data.value!==e&&(this.setData({value:e}),this.triggerEvent("change",{type:t,value:e}),this.triggerEvent(t,e))}},onMinus:function(){this.onChange("minus")},onPlus:function(){this.onChange("plus")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/stepper/index.js'});require("pages/fansClub/pages/tpl/stepper/index.js");$gwx29_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_13 || [];
function gz$gwx29_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_13=true;
var x=['./pages/fansClub/pages/tpl/tabbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/tabbar/index.wxml'] = [$gwx29_XC_13, './pages/fansClub/pages/tpl/tabbar/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/tabbar/index.wxml'] = $gwx29_XC_13( './pages/fansClub/pages/tpl/tabbar/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/tabbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/tabbar/index.js";define("pages/fansClub/pages/tpl/tabbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{active:{type:Number,value:0},isIphoneX:{type:Boolean,value:!1}},methods:{onTap:function(e){var t=e.currentTarget.dataset,n=(t.index,t.url),o=getCurrentPages();n!=="/"+o[o.length-1].route&&getApp().goto(n,!0)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/tabbar/index.js'});require("pages/fansClub/pages/tpl/tabbar/index.js");$gwx29_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_14 || [];
function gz$gwx29_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container-class container'])
Z([[7],[3,'label']])
Z([[7],[3,'tip']])
Z([[7],[3,'hasInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_14=true;
var x=['./pages/fansClub/pages/tpl/textarea/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_14_1()
var t5D=_n('view')
_rz(z,t5D,'class',0,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,1,e,s,gg)){e6D.wxVkey=1
var o8D=_v()
_(e6D,o8D)
if(_oz(z,2,e,s,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,3,e,s,gg)){b7D.wxVkey=1
}
e6D.wxXCkey=1
b7D.wxXCkey=1
_(r,t5D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/textarea/index.wxml'] = [$gwx29_XC_14, './pages/fansClub/pages/tpl/textarea/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/textarea/index.wxml'] = $gwx29_XC_14( './pages/fansClub/pages/tpl/textarea/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/textarea/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/textarea/index.js";define("pages/fansClub/pages/tpl/textarea/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){var t=(e.detail||{}).value,n=void 0===t?"":t;this.triggerEvent("input",n),this.setData({value:n,valueLength:a.calStrLen(n)})}var t=require("../../../../../scripts/utils"),a=require("../../scripts/utils"),n=getApp();Component({behaviors:["wx://form-field"],externalClasses:["container-class","textarea-class","label-class","surface-class","tip-class"],properties:{autoHeight:{type:Boolean,value:!1},adjustPosition:{type:Boolean,value:!0},cursor:{type:Number},cursorSpacing:{type:Number,value:80},disabled:{type:Boolean,value:!1},focus:{type:Boolean,value:!1},label:{type:String,value:""},maxlength:{type:Number,value:140},placeholder:{type:String,value:""},placeholderStyle:{type:String,value:""},radius:{type:String,value:"0"},required:{type:Boolean,value:!1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},tip:{type:String,value:""},hasInfo:{type:Boolean,value:!0}},data:{valueLength:0},created:function(){this.inputHandler=t.debounce(e,500)},attached:function(){var e=this;n.on("changeTextareaInfo",(function(t){e.setData({valueLength:a.calStrLen(t)})}))},detached:function(){n.off("changeTextareaInfo")},methods:{onInput:function(e){this.inputHandler(e)},onFocus:function(){this.triggerEvent("focus")},onBlur:function(){this.triggerEvent("blur")},onConfirm:function(){this.triggerEvent("confirm",this.data.value)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/textarea/index.js'});require("pages/fansClub/pages/tpl/textarea/index.js");$gwx29_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_15 || [];
function gz$gwx29_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[2,'!'],[[7],[3,'isSearchShow']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSearchShow']]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]])
Z(z[1])
Z([3,'body'])
Z([[7],[3,'signUpUsers']])
Z([3,'userId'])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'examineStatus',[[7],[3,'examineStatus']]]],[[8],'briefInfo',[[7],[3,'briefInfo']]]],[[8],'approvedNum',[[7],[3,'approvedNum']]]])
Z([3,'candidate-item'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'signUpUsers']],[[2,'!'],[[6],[[7],[3,'signUpUsers']],[3,'length']]]],[[2,'==='],[[7],[3,'examineStatus']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'signUpUsers']],[[2,'!'],[[6],[[7],[3,'signUpUsers']],[3,'length']]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]])
Z([[2,'!'],[[7],[3,'signUpUsers']]])
Z([[2,'&&'],[[7],[3,'canExamine']],[[2,'>'],[[6],[[7],[3,'signUpUsers']],[3,'length']],[1,0]]])
Z([[7],[3,'isTextareaShow']])
Z([[7],[3,'isSearchShow']])
Z([3,'search-content'])
Z([[7],[3,'searchUsers']])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[2,'!'],[[6],[[7],[3,'searchUsers']],[3,'length']]])
Z([[7],[3,'toast_msg']])
Z([[7],[3,'showExport']])
Z([[7],[3,'activityId']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'examineStatus']],[1,0]],[1,1],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_15=true;
var x=['./pages/fansClub/pages/user/examination.wxml','./tpl/candidate-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_15_1()
var o0D=e_[x[0]].i
var fAE=e_[x[0]].j
_ai(o0D,x[1],e_,x[0],1,1)
var lGE=_n('view')
_rz(z,lGE,'class',0,e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,1,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,2,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(lGE,eJE)
if(_oz(z,3,e,s,gg)){eJE.wxVkey=1
var bKE=_n('view')
_rz(z,bKE,'class',4,e,s,gg)
var fOE=_v()
_(bKE,fOE)
var cPE=function(oRE,hQE,cSE,gg){
var lUE=_v()
_(cSE,lUE)
var aVE=_oz(z,8,oRE,hQE,gg)
var tWE=_gd(x[0],aVE,e_,d_)
if(tWE){
var eXE=_1z(z,7,oRE,hQE,gg) || {}
var cur_globalf=gg.f
lUE.wxXCkey=3
tWE(eXE,eXE,lUE,gg)
gg.f=cur_globalf
}
else _w(aVE,x[0],1,1475)
return cSE
}
fOE.wxXCkey=2
_2z(z,5,cPE,e,s,gg,fOE,'item','index','userId')
var oLE=_v()
_(bKE,oLE)
if(_oz(z,9,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,10,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(bKE,oNE)
if(_oz(z,11,e,s,gg)){oNE.wxVkey=1
}
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
_(eJE,bKE)
}
aHE.wxXCkey=1
tIE.wxXCkey=1
eJE.wxXCkey=1
_(r,lGE)
var cBE=_v()
_(r,cBE)
if(_oz(z,12,e,s,gg)){cBE.wxVkey=1
}
var hCE=_v()
_(r,hCE)
if(_oz(z,13,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(r,oDE)
if(_oz(z,14,e,s,gg)){oDE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',15,e,s,gg)
var x1E=_v()
_(bYE,x1E)
var o2E=function(c4E,f3E,h5E,gg){
var c7E=_v()
_(h5E,c7E)
var o8E=_oz(z,19,c4E,f3E,gg)
var l9E=_gd(x[0],o8E,e_,d_)
if(l9E){
var a0E=_1z(z,18,c4E,f3E,gg) || {}
var cur_globalf=gg.f
c7E.wxXCkey=3
l9E(a0E,a0E,c7E,gg)
gg.f=cur_globalf
}
else _w(o8E,x[0],2,528)
return h5E
}
x1E.wxXCkey=2
_2z(z,16,o2E,e,s,gg,x1E,'item','index','userId')
var oZE=_v()
_(bYE,oZE)
if(_oz(z,20,e,s,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
_(oDE,bYE)
}
var cEE=_v()
_(r,cEE)
if(_oz(z,21,e,s,gg)){cEE.wxVkey=1
}
var oFE=_v()
_(r,oFE)
if(_oz(z,22,e,s,gg)){oFE.wxVkey=1
var tAF=_mz(z,'fans-export',['activityId',23,'type',1],[],e,s,gg)
_(oFE,tAF)
}
_ic(x[2],e_,x[0],e,s,r,gg);
cBE.wxXCkey=1
hCE.wxXCkey=1
oDE.wxXCkey=1
cEE.wxXCkey=1
oFE.wxXCkey=1
oFE.wxXCkey=3
o0D.pop()
fAE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/examination.wxml'] = [$gwx29_XC_15, './pages/fansClub/pages/user/examination.wxml'];else __wxAppCode__['pages/fansClub/pages/user/examination.wxml'] = $gwx29_XC_15( './pages/fansClub/pages/user/examination.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/examination";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/examination.js";define("pages/fansClub/pages/user/examination.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("./tpl/examination-api"),e=t.getExamineUsers,a=t.submitExamine,i=require("../scripts/utils").formatDate,s=require("../../../../scripts/utils").debounce,n=getApp(),o={data:{signUpUsers:null,userApproved:[],userUnapproved:[],searchUsers:[],isSearchShow:!1,activeTab:"approved",isTextareaShow:!1,searchBoxValue:"",isSearchBoxEmpty:!0,showExport:!1},signUpUsersCache:[],examineStatusTmp:0,pagination:{offset:0,limit:30,hasMore:!0},onLoad:function(t){this.options=t,this.options.fanActivityItemId&&this.setData({activityId:this.options.fanActivityItemId}),this.getBriefInfo(),this.searchInput=s(this.searchInput.bind(this),500)},getBriefInfo:function(){var t=this;n.request().get("/api/planetplus/activity/item/briefInfo.json").header({"content-type":"application/json"}).proxy("fansclub").query({fanActivityItemId:this.options.fanActivityItemId}).end().then((function(e){var a=e.body,s=a.success,n=a.data;if(s){var o=n.examineEndTime,r=n.endTime,c=n.status;n.examineEndTime=i(o,"YYYY-MM-DD HH:mm"),n.endTime=i(r,"YYYY-MM-DD HH:mm"),t.examineStatusTmp=c,t.setData({briefInfo:n,canExamine:0===c&&Date.now()>=r}),t.getUsers()}})).catch((function(e){t.reportError({message:"报名审核获取顶部信息失败",error:{message:e.message,stack:e.stack}})}))},getUsers:function(){var t=this;e(this.options.fanActivityItemId).then((function(e){var a=e.body,i=a.success,s=a.data;if(i){var n=t.pagination,o=n.offset,r=n.limit;t.signUpUsersCache=s;var c=t.examineStatusTmp,h=[],u=!1;if(0===c)h=s;else{var p=s.filter((function(t){return 104===t.status}));u=!!p.length;var f=s.filter((function(t){return 106===t.status})),d=0,m=0;p.forEach((function(t){d+=t.seatNum})),f.forEach((function(t){m+=t.seatNum})),h="approved"===t.data.activeTab?p:f,t.setData({userApproved:p,userUnapproved:f,approvedNum:d,unapprovedNum:m})}t.setData({signUpUsers:h.slice(o,r),examineStatus:c,showExport:c?u:!!s.length},(function(){t.pagination.offset=o+r,t.pagination.hasMore=t.pagination.offset<h.length}))}})).catch((function(e){return t.reportError(e)}))},onReachBottom:function(){var t=this,e={},a=this.pagination,i=a.offset,s=a.limit,n=a.hasMore,o=this.signUpUsersCache,r=this.data,c=r.userApproved,h=r.userUnapproved,u=r.activeTab;if(n){var p=[];(p=0===this.data.examineStatus?o:"approved"===u?c:h).slice(i,i+s).forEach((function(t,a){e["signUpUsers["+(i+a)+"]"]=t})),this.setData(e,(function(){t.pagination.offset=i+s,t.pagination.hasMore=t.pagination.offset<p.length}))}},onPullDownRefresh:function(){this.pagination.offset=0,this.pagination.hasMore=!0,this.getBriefInfo()},autoExamination:function(){var t=this;a(this.options.fanActivityItemId,[],!0).then((function(e){var a=e.body.alertMsg;a&&(t.toast(a,2e3),setTimeout((function(){n.goto(-1)}),2e3))})).catch((function(e){return t.toast(e.message)}))},manualExamination:function(){var t=this.data.briefInfo,e=t.remainingNum,a=t.signUpNum;n.signUpUsers=this.signUpUsersCache,n.goto("./manual-examination?fanActivityItemId="+this.options.fanActivityItemId+"&remainingNum="+e+"&signUpNum="+a)},switchToApproved:function(){this.switchTab("approved")},switchToUnapproved:function(){this.switchTab("unapproved")},switchTab:function(t){var e=this,a=this.pagination.limit,i=this.data,s=i.userApproved,n=i.userUnapproved;this.data.activeTab===t||this.setData({activeTab:t});var o="approved"===t?s:n;this.setData({signUpUsers:o.slice(0,a)},(function(){e.pagination.offset=0+a,e.pagination.hasMore=e.pagination.offset<o.length}))},qualified:function(t){var e=this,a=t.currentTarget.dataset.userid;n.request().post("/api/planetplus/home/responsible/qualified.json").header({"content-type":"application/x-www-form-urlencoded",token:n.$user&&n.$user.token}).send({fanActivityItemId:this.options.fanActivityItemId,userId:a}).proxyhost("fansclub").end().then((function(t){var a=t.body,i=a.success,s=a.alertMsg;i?(e.myToast(s||"补录成功",1e3,!0),e.data.isSearchShow&&e.setData({isSearchShow:!1,searchBoxValue:""}),e.onPullDownRefresh()):e.myToast(s||"补录失败",1e3,!1)})).catch((function(t){return e.reportError(t)}))},disqualified:function(t){var e=t.currentTarget.dataset.userid;this.setData({isTextareaShow:!0,idToDisqualified:e,cancelReason:"",textLength:0,isExceed:!1})},cancelDisqualified:function(){this.setData({isTextareaShow:!1,isExceed:!1,textLength:0})},checkDisqualified:function(t){var e=this,a=t.currentTarget.dataset,i=a.userid,s=a.exceed,o=a.reason;o?s||(n.request().post("/api/planetplus/home/responsible/disqualified.json").header({"content-type":"application/x-www-form-urlencoded",token:n.$user&&n.$user.token}).send({fanActivityItemId:this.options.fanActivityItemId,userId:i,cancelReason:o}).proxyhost("fansclub").end().then((function(t){var a=t.body,i=a.success,s=a.alertMsg;i?(e.myToast(s||"取消资格成功",1e3,!0),e.data.isSearchShow&&e.setData({isSearchShow:!1,searchBoxValue:""}),e.onPullDownRefresh()):e.myToast(s||"取消资格失败",1e3,!1)})).catch((function(t){return e.reportError(t)})),this.setData({isTextareaShow:!1,textLength:0})):this.setData({isExceed:!0}),this.setData({cancelReason:""})},searchInput:function(t){var a=this,i=t.detail.value;this.latestValue=i,i.length>0?e(this.options.fanActivityItemId,i).then((function(t){if(a.latestValue===i){var e=t.body,s=e.success,n=e.data;if(!s)throw new Error(JSON.stringify(t.body));a.setData({isSearchBoxEmpty:!1,isSearchShow:!0,searchUsers:n})}})).catch((function(t){a.latestValue===i&&(a.setData({isSearchBoxEmpty:!1,isSearchShow:!0,searchUsers:[]}),a.reportError(t))})):this.setData({isSearchBoxEmpty:!0,isSearchShow:!1,searchUsers:[]})},clearInput:function(t){var e=t.currentTarget.dataset,a=e.value,i=e.isempty;!1===i&&(i=!0,a=""),this.setData({searchBoxValue:a,isSearchBoxEmpty:i,isSearchShow:!1})},textareaInput:function(t){var e,a=t.detail.value,i=a.length;e=i>100,this.setData({textLength:i,cancelReason:a,isExceed:e})},myToast:function(t,e,a){var i=this;if("string"==typeof t)return this.setData({toast_msg:t,isDel:a}),clearTimeout(this._toastTimer),this._toastTimer=setTimeout((function(){i.setData({toast_msg:""})}),e||2500),this},onBlur:function(){var t=this.data.isSearchBoxEmpty;this.setData({isSearchShow:!t})},onFocus:function(){this.setData({isSearchShow:!0})},preventScroll:function(){}};n.MoviePage(o)}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/examination.js'});require("pages/fansClub/pages/user/examination.js");$gwx29_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_16 || [];
function gz$gwx29_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'group-page'])
Z([3,'group-upload-container'])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'群二维码']],[[8],'target',[1,'groupQRCode']]],[[8],'qrCode',[[6],[[7],[3,'groupInfo']],[3,'groupQRCode']]]],[[8],'required',[[7],[3,'required']]]],[[8],'isGroup',[1,true]]])
Z([3,'upload-item'])
Z([[9],[[9],[[9],[[8],'title',[1,'影迷会长微信二维码']],[[8],'target',[1,'personalQRCode']]],[[8],'qrCode',[[6],[[7],[3,'groupInfo']],[3,'personalQRCode']]]],[[8],'isGroup',[1,false]]])
Z(z[4])
Z([3,'onInput'])
Z([3,'textarea-container'])
Z([3,'备注'])
Z([3,'100'])
Z([3,'comment'])
Z([3,''])
Z([3,'12rpx'])
Z([[6],[[7],[3,'groupInfo']],[3,'comment']])
Z(z[4])
Z([[7],[3,'isGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_16=true;
var x=['./pages/fansClub/pages/user/group.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["upload-item"]=function(e,s,r,gg){
var z=gz$gwx29_XC_16_1()
var b=x[0]+':upload-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/user/group.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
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
var z=gz$gwx29_XC_16_1()
var bCF=e_[x[0]].j
var oDF=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var xEF=_n('view')
_rz(z,xEF,'class',2,e,s,gg)
var oFF=_v()
_(xEF,oFF)
var fGF=_oz(z,4,e,s,gg)
var cHF=_gd(x[0],fGF,e_,d_)
if(cHF){
var hIF=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oFF.wxXCkey=3
cHF(hIF,hIF,oFF,gg)
gg.f=cur_globalf
}
else _w(fGF,x[0],1,418)
var oJF=_v()
_(xEF,oJF)
var cKF=_oz(z,6,e,s,gg)
var oLF=_gd(x[0],cKF,e_,d_)
if(oLF){
var lMF=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oJF.wxXCkey=3
oLF(lMF,lMF,oJF,gg)
gg.f=cur_globalf
}
else _w(cKF,x[0],1,579)
_(oDF,xEF)
var aNF=_mz(z,'fans-textarea',['catchinput',7,'containerClass',1,'label',2,'maxlength',3,'name',4,'placeholder',5,'radius',6,'value',7],[],e,s,gg)
_(oDF,aNF)
_(r,oDF)
_ic(x[1],e_,x[0],e,s,r,gg);
bCF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/group.wxml'] = [$gwx29_XC_16, './pages/fansClub/pages/user/group.wxml'];else __wxAppCode__['pages/fansClub/pages/user/group.wxml'] = $gwx29_XC_16( './pages/fansClub/pages/user/group.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/group";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/group.js";define("pages/fansClub/pages/user/group.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t},e=getApp(),r=require("../scripts/utils");e.MoviePage({data:{groupInfo:{comment:"",groupQRCode:"",personalQRCode:""},groupStatus:0,disabled:!1,required:!1},mode:"create",onLoad:function(t){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function o(n,a){try{var i=e[n](a),s=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function r(){return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.fanActivityItemId=t.fanActivityItemId,e.groupStatus=t.groupStatus,e.fetchGroupInfo(),r.next=5,require.async("../../../../pages/reviewsub/scripts/_uploadImage").catch((function(t){e.reportError(t)}));case 5:e._uploadImage=r.sent;case 6:case"end":return r.stop()}}),r,e)})))()},onSubmit:function(o){var n=this;this.setData({disabled:!0});var a=Object.assign({},this.data).groupInfo,i=this.mode,s=this.fanActivityItemId,u=o.detail.value.comment,c=void 0===u?"":u,d=void 0;return a.groupQRCode?r.calStrLen(c)>100&&(d="备注已超出100字"):(d="请填写群二维码",this.setData({required:!0})),d?(this.toast(d),void this.setData({disabled:!1})):e.request().post("/api/planetplus/home/group/"+i+".json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).send(t({fanActivityItemId:s},a)).proxyhost("fansclub").end().then((function(t){var e=t.body,r=e.success,o=e.alertMsg,a=e.code,u=e.errMsg;e.data,r?n.toast(("create"===i?"创建":"修改")+"成功",1e3,(function(){return wx.redirectTo({url:"./group-info?fanActivityItemId="+s})})):(o&&(n.setData({disabled:!1}),n.toast(o)),u&&(n.setData({disabled:!1}),n.reportError({messagge:u,code:a,fanActivityItemId:s,mode:i})))})).catch(this.handleError)},onUpload:function(t){var r=this,o=(t.detail.data,this.data.groupInfo),n=t.currentTarget.dataset;n&&0!==Object.keys(n).length&&e.wx2promiseify(wx.chooseImage,{count:1}).then((function(t){var e=t.tempFilePaths;e&&1===e.length&&r._uploadImage(e[0]).then((function(t){if(!t)throw new Error("影迷会-图片上传失败");o[n.target]=t,r.setData({groupInfo:o}),r.toast("上传成功")})).catch(r.handleError)}))},fetchGroupInfo:function(){var t=this;e.request().get("/api/planetplus/home/group/query.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).query({fanActivityItemId:this.fanActivityItemId}).proxyhost("fansclub").end().then((function(r){var o=r.body,n=o.success,a=o.alertMsg,i=(o.code,o.errMsg,o.data);if(n){var s=void 0===i?{}:i;return s.groupQRCode?(t.mode="update",e.title("编辑群组")):t.mode="create",void t.setData({groupInfo:s,groupStatus:t.groupStatus},(function(){e.emit("changeTextareaInfo",s.comment||"")}))}a&&t.toast(a)})).catch(this.reportError)},onInput:function(t){var e=this.data.groupInfo;e.comment=t.detail,this.setData({groupInfo:e})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/group.js'});require("pages/fansClub/pages/user/group.js");$gwx29_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_17 || [];
function gz$gwx29_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'groupInfo']],[3,'personalQRCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_17=true;
var x=['./pages/fansClub/pages/user/group-info.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_17_1()
var ePF=e_[x[0]].j
var bQF=_v()
_(r,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
bQF.wxXCkey=1
ePF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/group-info.wxml'] = [$gwx29_XC_17, './pages/fansClub/pages/user/group-info.wxml'];else __wxAppCode__['pages/fansClub/pages/user/group-info.wxml'] = $gwx29_XC_17( './pages/fansClub/pages/user/group-info.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/group-info";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/group-info.js";define("pages/fansClub/pages/user/group-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({data:{groupInfo:{comment:"",groupQRCode:"",personalQRCode:""}},onLoad:function(t){this.fanActivityItemId=t.fanActivityItemId,this.fetchGroupInfo()},fetchGroupInfo:function(){var e=this;t.request().get("/api/planetplus/home/group/query.json").header({"content-type":"application/json",token:t.$user&&t.$user.token}).query({fanActivityItemId:this.fanActivityItemId}).proxyhost("fansclub").end().then((function(t){var o=t.body,r=o.success,a=o.alertMsg,n=(o.code,o.errMsg,o.data);if(r){var i=void 0===n?{}:n;return!i.groupQRCode&&a&&e.toast(a),void e.setData({groupInfo:i})}a&&e.toast(a)})).catch(this.reportError)},onPreviewImage:function(t){var e=t.currentTarget.dataset.image,o=this.data.groupInfo;if(e&&o[e]){var r=[o.groupQRCode];o.personalQRCode&&r.push(o.personalQRCode),wx.previewImage({current:o[e],urls:r})}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/group-info.js'});require("pages/fansClub/pages/user/group-info.js");$gwx29_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_18 || [];
function gz$gwx29_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'猫眼影迷会'])
Z([3,'body'])
Z([[7],[3,'isChairman']])
Z([3,'activity-list'])
Z([[2,'!=='],[[7],[3,'activeTab']],[1,'chairman']])
Z([[7],[3,'responsibleActivityInfos']])
Z([[6],[[7],[3,'item']],[3,'fanActivityItemId']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'activeTab',[[7],[3,'activeTab']]]])
Z([3,'activity-item'])
Z([[2,'==='],[[6],[[7],[3,'responsibleActivityInfos']],[3,'length']],[1,0]])
Z([[2,'!=='],[[7],[3,'activeTab']],[1,'member']])
Z([[7],[3,'takePartInActivityInfos']])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[2,'==='],[[6],[[7],[3,'takePartInActivityInfos']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[2,'==='],[[7],[3,'activeTab']],[1,'member']]],[[2,'=='],[[6],[[7],[3,'takePartInActivityInfos']],[3,'length']],[1,0]]])
Z(z[8])
Z(z[8])
Z([[2,'==='],[[7],[3,'activeTab']],[1,'member']])
Z(z[19])
Z([[2,'==='],[[7],[3,'activeTab']],[1,'chairman']])
Z([3,'buttons'])
Z([[2,'>='],[[7],[3,'groupStatus']],[1,0]])
Z([[2,'==='],[[7],[3,'needSignUp']],[1,0]])
Z([[2,'==='],[[7],[3,'check']],[1,1]])
Z([1,1])
Z([[7],[3,'isIphoneX']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_18=true;
var x=['./pages/fansClub/pages/user/index.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["activity-item"]=function(e,s,r,gg){
var z=gz$gwx29_XC_18_1()
var b=x[0]+':activity-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/user/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',18,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,20,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,21,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',22,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,23,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,24,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,25,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,cF)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_18_1()
var xSF=e_[x[0]].j
var oTF=_n('fans-navigation')
_rz(z,oTF,'navigationText',0,e,s,gg)
_(r,oTF)
var fUF=_n('view')
_rz(z,fUF,'class',1,e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,2,e,s,gg)){cVF.wxVkey=1
}
var oXF=_n('view')
_rz(z,oXF,'class',3,e,s,gg)
var cYF=_n('view')
_rz(z,cYF,'hidden',4,e,s,gg)
var l1F=_v()
_(cYF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_v()
_(b5F,x7F)
var o8F=_oz(z,8,e4F,t3F,gg)
var f9F=_gd(x[0],o8F,e_,d_)
if(f9F){
var c0F=_1z(z,7,e4F,t3F,gg) || {}
var cur_globalf=gg.f
x7F.wxXCkey=3
f9F(c0F,c0F,x7F,gg)
gg.f=cur_globalf
}
else _w(o8F,x[0],1,956)
return b5F
}
l1F.wxXCkey=2
_2z(z,5,a2F,e,s,gg,l1F,'item','index','{{item.fanActivityItemId}}')
var oZF=_v()
_(cYF,oZF)
if(_oz(z,9,e,s,gg)){oZF.wxVkey=1
}
oZF.wxXCkey=1
_(oXF,cYF)
var hAG=_n('view')
_rz(z,hAG,'hidden',10,e,s,gg)
var cCG=_v()
_(hAG,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_v()
_(tGG,bIG)
var oJG=_oz(z,14,aFG,lEG,gg)
var xKG=_gd(x[0],oJG,e_,d_)
if(xKG){
var oLG=_1z(z,13,aFG,lEG,gg) || {}
var cur_globalf=gg.f
bIG.wxXCkey=3
xKG(oLG,oLG,bIG,gg)
gg.f=cur_globalf
}
else _w(oJG,x[0],1,1387)
return tGG
}
cCG.wxXCkey=2
_2z(z,11,oDG,e,s,gg,cCG,'item','index','{{item.fanActivityItemId}}')
var oBG=_v()
_(hAG,oBG)
if(_oz(z,15,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
_(oXF,hAG)
_(fUF,oXF)
var hWF=_v()
_(fUF,hWF)
if(_oz(z,16,e,s,gg)){hWF.wxVkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
_(r,fUF)
var fMG=_mz(z,'fans-tabbar',['active',26,'isIphoneX',1],[],e,s,gg)
_(r,fMG)
_ic(x[1],e_,x[0],e,s,r,gg);
xSF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/index.wxml'] = [$gwx29_XC_18, './pages/fansClub/pages/user/index.wxml'];else __wxAppCode__['pages/fansClub/pages/user/index.wxml'] = $gwx29_XC_18( './pages/fansClub/pages/user/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/index.js";define("pages/fansClub/pages/user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../scripts/utils"),a=t.safeGet,i=t.formatDate,n={data:{navBar:{title:"我的",titleColor:"white",backgroundColor:"transparent",noHeightHolder:!0},role:{},activeTab:"",takePartInActivityInfos:[],responsibleActivityInfos:[]},val_cid:"c_movie_edyuvk60",onLoad:function(){var t=e.getUser()||{},i=a(t,"wxUserInfo.userInfo",{}),n=i.nickName,o=i.avatarUrl;this.setData({hasLogin:!!t.token,user:{avatar:o||"",nickName:t.token?n||t.userName:"请点击头像登录"}})},onShow:function(){this.getFanActivityInfo(),this.loginRefresh()},getFanActivityInfo:function(){var t=this;(e.getUser()||{}).token&&e.request().get("/api/planetplus/home/page.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).proxyhost("fansclub").end().then((function(a){var n=a.body,o=n.success,r=n.data;if(o){var s=r.roleName,c=r.roleType,f=r.takePartInActivityInfos,m=r.responsibleActivityInfos,v=e.img;f.forEach((function(e){e.showTime=i(e.showTime,"YYYY/MM/DD HH:mm"),e.imageURL=v(e.imageURL,{w:180,h:252})})),m.forEach((function(e){e.showTime=i(e.showTime,"YYYY/MM/DD HH:mm"),e.imageURL=v(e.imageURL,{w:180,h:252})})),t.setData({role:{roleName:s,roleType:c},isChairman:8===c,takePartInActivityInfos:f,responsibleActivityInfos:m,activeTab:t.data.activeTab||(8===c?"chairman":"member")})}else t.setData({activeTab:"member"})})).catch((function(){t.setData({activeTab:"member"})}))},switchTab:function(e){var t=e.currentTarget.dataset.name;this.setData({activeTab:t})},loginRefresh:function(){var t=e.getUser();if(t&&t.wxUserInfo&&t.wxUserInfo.userInfo){var a=t.wxUserInfo.userInfo,i=a.nickName,n=a.userName,o=a.avatarUrl;this.setData({user:{nickName:i||n,avatar:o},hasLogin:!0}),this.getFanActivityInfo()}}};e.MoviePage(n)}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/index.js'});require("pages/fansClub/pages/user/index.js");$gwx29_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_19 || [];
function gz$gwx29_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onInput'])
Z([3,'search'])
Z([3,'关键词搜索'])
Z([3,'70rpx'])
Z([[7],[3,'inputValue']])
Z([3,'body'])
Z([[7],[3,'signUpUsers']])
Z([3,'userId'])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'isSelected',[[6],[[7],[3,'item']],[3,'isSelected']]]],[[8],'hasCheckbox',[1,true]]],[[8],'isLastOne',[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'signUpUsers']],[3,'length']],[1,1]]]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'candidate-item'])
Z([[2,'&&'],[[7],[3,'signUpUsers']],[[2,'!'],[[6],[[7],[3,'signUpUsers']],[3,'length']]]])
Z([[2,'!'],[[7],[3,'signUpUsers']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_19=true;
var x=['./pages/fansClub/pages/user/manual-examination.wxml','./tpl/candidate-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_19_1()
var hOG=e_[x[0]].i
var oPG=e_[x[0]].j
_ai(hOG,x[1],e_,x[0],1,1)
var cQG=_mz(z,'my-input',['bind:input',0,'confirmType',1,'placeholder',1,'radius',2,'value',3],[],e,s,gg)
_(r,cQG)
var oRG=_n('view')
_rz(z,oRG,'class',5,e,s,gg)
var tUG=_v()
_(oRG,tUG)
var eVG=function(oXG,bWG,xYG,gg){
var f1G=_v()
_(xYG,f1G)
var c2G=_oz(z,9,oXG,bWG,gg)
var h3G=_gd(x[0],c2G,e_,d_)
if(h3G){
var o4G=_1z(z,8,oXG,bWG,gg) || {}
var cur_globalf=gg.f
f1G.wxXCkey=3
h3G(o4G,o4G,f1G,gg)
gg.f=cur_globalf
}
else _w(c2G,x[0],1,493)
return xYG
}
tUG.wxXCkey=2
_2z(z,6,eVG,e,s,gg,tUG,'item','index','userId')
var lSG=_v()
_(oRG,lSG)
if(_oz(z,10,e,s,gg)){lSG.wxVkey=1
}
var aTG=_v()
_(oRG,aTG)
if(_oz(z,11,e,s,gg)){aTG.wxVkey=1
}
lSG.wxXCkey=1
aTG.wxXCkey=1
_(r,oRG)
var c5G=_n('fans-modal')
_(r,c5G)
_ic(x[2],e_,x[0],e,s,r,gg);
hOG.pop()
oPG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/manual-examination.wxml'] = [$gwx29_XC_19, './pages/fansClub/pages/user/manual-examination.wxml'];else __wxAppCode__['pages/fansClub/pages/user/manual-examination.wxml'] = $gwx29_XC_19( './pages/fansClub/pages/user/manual-examination.wxml' );
	;__wxRoute = "pages/fansClub/pages/user/manual-examination";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/user/manual-examination.js";define("pages/fansClub/pages/user/manual-examination.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,s){return t in e?Object.defineProperty(e,t,{value:s,enumerable:!0,configurable:!0,writable:!0}):e[t]=s,e}var t=require("./tpl/examination-api"),s=t.getExamineUsers,i=t.submitExamine,n=require("../tpl/modal/modal"),a=getApp(),r={selectedUsers:{},signUpUsersCache:[],searchUserCache:[],data:{navBar:{title:"手动审核"},selectedSeatCount:0,signUpUsers:null,inputCtrlTxt:"搜索",inputValue:""},onLoad:function(e){this.options=e,this.signUpUsersCache=a.signUpUsers?JSON.parse(JSON.stringify(a.signUpUsers)):[],delete a.signUpUsers,this.setData({remainingNum:+e.remainingNum}),this.getUsers()},clearKeyword:function(){"清空"===this.data.inputCtrlTxt&&(this.keyword="",this.setData({inputValue:"",inputCtrlTxt:"搜索"}),this.getUsers())},onInput:function(e){var t=this.data.inputCtrlTxt;this.keyword=e.detail.trim()||"",this.debouncedSearch||(this.debouncedSearch=this.searchUser(500)),this.keyword&&"搜索"===t&&this.setData({inputCtrlTxt:"清空"}),this.keyword||"清空"!==t||this.setData({inputCtrlTxt:"搜索"}),this.keyword?this.debouncedSearch(this.keyword,0,10):this.getUsers()},searchUser:function(e){var t=this,s=void 0;return function(i){s&&clearTimeout(s),s=setTimeout((function(){var e=s;a.request().get("/api/planetplus/home/responsible/searchUser.json").header({"content-type":"application/json",token:a.$user&&a.$user.token}).proxyhost("fansclub").query({fanActivityItemId:t.options.fanActivityItemId,keyword:i}).end().then((function(i){var n=i.body,a=n.success,r=n.data;a&&e===s&&t.keyword&&(t.searchUserCache=r,t.setData({signUpUsers:r}))}))}),e)}},getUsers:function(){var e=this,t=this.signUpUsersCache;(t&&t.length?Promise.resolve(t):s(e.options.fanActivityItemId).then((function(t){var s=t.body,i=s.success,n=s.data;return i?(e.signUpUsersCache=n,n):[]}))).then((function(t){e.setData({signUpUsers:t})})).catch((function(t){e.reportError({message:"获取待审核用户列表失败",error:{message:t.message,stack:t.stack}})}))},toggleSelect:function(t){var s,i=t.currentTarget.dataset.index,n=this.data,a=n.signUpUsers,r=n.selectedSeatCount,o="signUpUsers["+i+"].isSelected",c=a[i],u=c.isSelected,h=c.seatNum,d=!u;this.selectedUsers[c.userId]=d?c:void 0,this.setData((e(s={},o,d),e(s,"selectedSeatCount",+r+(d?h:-h)),s))},toggleAll:function(){var e=this.data,t=e.signUpUsers,s=e.selectedSeatCount,i=0===s,n={},a=this.keyword?this.searchUserCache:this.signUpUsersCache;s=0,i?(a.forEach((function(e){s+=e.seatNum,n[e.userId]=e})),t=t.map((function(e){return e.isSelected=!0,e}))):t=t.map((function(e){return e.isSelected=!1,e})),this.selectedUsers=n,this.setData({signUpUsers:t,selectedSeatCount:s})},onSubmitExamine:function(){var e=this.data,t=e.signUpUsers,s=e.selectedSeatCount,i=this.options,a=i.remainingNum,r=i.signUpNum;a=+a,r=+r;var o="",c={};if(!(s<=0)){var u=t.filter((function(e){return e.isSelected})).map((function(e){return e.userId}));r<=a?s<r&&(o="请选择更多名额",c={cancelText:"手动添加",confirmText:"随机补位"}):s<a?(o="请选择更多名额",c={cancelText:"手动添加",confirmText:"随机补位"}):s>a&&(o="可用名额不足",c={cancelText:"手动删减",confirmText:"随机通过"}),o?(c.onConfirm=this.submitExamine.bind(this,u,!0),this.setData({modal:{title:o,selectedSeatCount:s,remainingNum:a}},(function(){n.showModal(c)}))):this.submitExamine(u)}},submitExamine:function(e,t){var s=this;i(this.options.fanActivityItemId,e,t).then((function(e){var t=e.body.alertMsg;t&&(s.toast(t,2e3),setTimeout((function(){wx.navigateBack({delta:2})}),2e3))})).catch((function(e){s.reportError({message:"提交审核失败",error:{stack:e.stack,message:e.message}})}))}};a.MoviePage(r)}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/user/manual-examination.js'});require("pages/fansClub/pages/user/manual-examination.js");