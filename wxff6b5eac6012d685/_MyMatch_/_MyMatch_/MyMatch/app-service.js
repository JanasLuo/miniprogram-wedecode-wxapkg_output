var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['MyMatch/pages/AuthorizedApproval/AuthorizedApproval.json'] = {"navigationBarTitleText":"我的比赛证书","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/BasicData/BasicData.json'] = {"navigationBarTitleText":"基础数据","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/MyData/MyData.json'] = {"navigationBarTitleText":"我的数据","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/RankingList/RankingList.json'] = {"navigationBarTitleText":"排行榜","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/addTeam/addTeam.json'] = {"navigationBarTitleText":"添加队伍","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/addTeamBatch/addTeamBatch.json'] = {"navigationBarTitleText":"添加队伍","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/agreement/agreement.json'] = {"navigationBarTitleText":"注册须知","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/certificate/certificate.json'] = {"navigationBarTitleText":"参赛证书","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/checkin/checkin.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/customerMemberInfo/customerMemberInfo.json'] = {"navigationBarTitleText":"运动员注册","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/drawLots/drawLots.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/find_yourself/caijian/caijian.json'] = {"usingComponents":{"image-cropper":"/MyMatch/pages/image-cropper/image-cropper"},"navigationBarTitleText":"裁剪图片","disableScroll":true};
		__wxAppCode__['MyMatch/pages/find_yourself/find_yourself.json'] = {"usingComponents":{"image-cropper":"/MyMatch/pages/image-cropper/image-cropper"},"navigationBarTitleText":"找自己","disableScroll":true};
		__wxAppCode__['MyMatch/pages/image-cropper/image-cropper.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/index/index.json'] = {"navigationBarTitleText":"网球记","usingComponents":{},"backgroundTextStyle":"dark","enablePullDownRefresh":true};
		__wxAppCode__['MyMatch/pages/information/information.json'] = {"navigationBarTitleText":"网球记赛事","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/itemInfo/itemInfo.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/itemtemplate/itemtemplate.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/liveScoreBoard/liveScoreBoard.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/memberCertificateManager/memberCertificateManager.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/pair/pair.json'] = {"usingComponents":{}};
		__wxAppCode__['MyMatch/pages/pointmatch/pointmatch.json'] = {"navigationBarTitleText":"积分排名","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/refund/refund.json'] = {"navigationBarTitleText":"退款审核","usingComponents":{},"navigationBarBackgroundColor":"#f6f6f6"};
		__wxAppCode__['MyMatch/pages/score/score.json'] = {"pageOrientation":"landscape","navigationBarBackgroundColor":"#0b5196","navigationBarTitleText":"记分板","navigationBarTextStyle":"white","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.json'] = {"navigationBarTitleText":"技术数据","usingComponents":{}};
		__wxAppCode__['MyMatch/pages/tournament/tournament.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationBarTitleText":"网球记赛事-赛事信息","navigationStyle":"custom","navigationBarTextStyle":"black"};
		__wxAppCode__['MyMatch/pages/tournamentStadiumList/tournamentStadiumList.json'] = {"usingComponents":{},"navigationBarTitleText":"选择场馆"};
		__wxAppCode__['MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.json'] = {"navigationBarTitleText":"查看比分变更记录","usingComponents":{},"navigationBarBackgroundColor":"#f6f6f6"};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['MyMatch/chunk_0',['MyMatch/pages/AuthorizedApproval/AuthorizedApproval',]],['MyMatch/chunk_1',['MyMatch/pages/BasicData/BasicData',]],['MyMatch/chunk_10',['MyMatch/pages/drawLots/drawLots',]],['MyMatch/chunk_11',['MyMatch/pages/find_yourself/caijian/caijian',]],['MyMatch/chunk_12',['MyMatch/pages/find_yourself/find_yourself',]],['MyMatch/chunk_13',['MyMatch/pages/image-cropper/image-cropper',]],['MyMatch/chunk_14',['MyMatch/pages/index/index',]],['MyMatch/chunk_15',['MyMatch/pages/information/information',]],['MyMatch/chunk_16',['MyMatch/pages/itemInfo/itemInfo',]],['MyMatch/chunk_17',['MyMatch/pages/itemtemplate/itemtemplate',]],['MyMatch/chunk_18',['MyMatch/pages/liveScoreBoard/liveScoreBoard',]],['MyMatch/chunk_19',['MyMatch/pages/memberCertificateManager/memberCertificateManager',]],['MyMatch/chunk_2',['MyMatch/pages/MyData/MyData',]],['MyMatch/chunk_20',['MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail',]],['MyMatch/chunk_21',['MyMatch/pages/pair/pair',]],['MyMatch/chunk_22',['MyMatch/pages/pointmatch/pointmatch',]],['MyMatch/chunk_23',['MyMatch/pages/refund/refund',]],['MyMatch/chunk_24',['MyMatch/pages/score/score',]],['MyMatch/chunk_25',['MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf',]],['MyMatch/chunk_26',['MyMatch/pages/tournament/tournament',]],['MyMatch/chunk_27',['MyMatch/pages/tournamentStadiumList/tournamentStadiumList',]],['MyMatch/chunk_28',['MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog',]],['MyMatch/chunk_3',['MyMatch/pages/RankingList/RankingList',]],['MyMatch/chunk_4',['MyMatch/pages/addTeam/addTeam',]],['MyMatch/chunk_5',['MyMatch/pages/addTeamBatch/addTeamBatch',]],['MyMatch/chunk_6',['MyMatch/pages/agreement/agreement',]],['MyMatch/chunk_7',['MyMatch/pages/certificate/certificate',]],['MyMatch/chunk_8',['MyMatch/pages/checkin/checkin',]],['MyMatch/chunk_9',['MyMatch/pages/customerMemberInfo/customerMemberInfo',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./MyMatch/pages/RankingList/RankingList.wxml']={};
f_['./MyMatch/pages/RankingList/RankingList.wxml']['util'] =f_['./utils/util.wxs'] || nv_require("p_./utils/util.wxs");
f_['./MyMatch/pages/RankingList/RankingList.wxml']['util']();

f_['./MyMatch/pages/pointmatch/pointmatch.wxml']={};
f_['./MyMatch/pages/pointmatch/pointmatch.wxml']['util'] =f_['./utils/util.wxs'] || nv_require("p_./utils/util.wxs");
f_['./MyMatch/pages/pointmatch/pointmatch.wxml']['util']();

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[7],[3,'goodsList']])
Z([[6],[[7],[3,'item']],[3,'ordersn']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'noData']]],[[2,'!='],[[6],[[7],[3,'item']],[3,'status']],[1,'0']]],[[2,'!='],[[6],[[7],[3,'item']],[3,'status']],[1,'-1']]])
Z([3,'enrollment'])
Z([3,'enrollment-top'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'payStatus']],[1,'PAID']])
Z([[6],[[7],[3,'item']],[3,'certificate_img']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'certificate_img']]])
Z([[6],[[7],[3,'item']],[3,'payTime']])
Z([3,'enrollment-bottom'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'statusstr']],[1,'待评价']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'1']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'3']]])
Z([[7],[3,'noData']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./MyMatch/pages/AuthorizedApproval/AuthorizedApproval.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,3,hG,cF,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',4,hG,cF,gg)
var aL=_n('view')
_rz(z,aL,'class',5,hG,cF,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,6,hG,cF,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,7,hG,cF,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,8,hG,cF,gg)){bO.wxVkey=1
}
var oP=_v()
_(aL,oP)
if(_oz(z,9,hG,cF,gg)){oP.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
_(lK,aL)
var xQ=_n('view')
_rz(z,xQ,'class',10,hG,cF,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,11,hG,cF,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,12,hG,cF,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(lK,xQ)
_(oJ,lK)
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,1,fE,e,s,gg,oD,'item','index','{{item.ordersn}}')
var xC=_v()
_(oB,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/AuthorizedApproval/AuthorizedApproval.wxml'] = [$gwx6_XC_0, './MyMatch/pages/AuthorizedApproval/AuthorizedApproval.wxml'];else __wxAppCode__['MyMatch/pages/AuthorizedApproval/AuthorizedApproval.wxml'] = $gwx6_XC_0( './MyMatch/pages/AuthorizedApproval/AuthorizedApproval.wxml' );
	;__wxRoute = "MyMatch/pages/AuthorizedApproval/AuthorizedApproval";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/AuthorizedApproval/AuthorizedApproval.js";define("MyMatch/pages/AuthorizedApproval/AuthorizedApproval.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp();require("../../../utils/util");Page({data:{goodsList:"",noData:!1,dis:"none",dis1:"block",src:"",unionid:wx.getStorageSync("unionid")},onLoad:function(t){this.getList()},getList:function(){var e=this;wx.request({url:t.globalData.certificate_url+"?i=1&r=order.index.get_list",method:"GET",data:{unionid:this.data.unionid},success:function(t){var o=t.data.list;null!=o?(o.forEach((function(t){})),e.setData({noData:!1,goodsList:o})):e.setData({noData:!0,goodsList:""})}})},xiazai:function(t){var e=t.currentTarget.dataset.src;this.setData({src:e}),wx.getImageInfo({src:e,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})}})},imgYu:function(t){var e=t.currentTarget.dataset.src,o=[t.currentTarget.dataset.src];wx.previewImage({current:e,urls:o})},zhifu:function(){},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/AuthorizedApproval/AuthorizedApproval.js'});require("MyMatch/pages/AuthorizedApproval/AuthorizedApproval.js");$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./MyMatch/pages/BasicData/BasicData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/BasicData/BasicData.wxml'] = [$gwx6_XC_1, './MyMatch/pages/BasicData/BasicData.wxml'];else __wxAppCode__['MyMatch/pages/BasicData/BasicData.wxml'] = $gwx6_XC_1( './MyMatch/pages/BasicData/BasicData.wxml' );
	;__wxRoute = "MyMatch/pages/BasicData/BasicData";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/BasicData/BasicData.js";define("MyMatch/pages/BasicData/BasicData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),e=require("../../../utils/util");Page({data:{startData:"",endData:"",clubId:"",Datas:""},bindPickerStartData:function(t){this.setData({startData:t.detail.value}),this.getbasicdata(this.data.startData,this.data.endData)},bindPickerEndData:function(t){this.setData({endData:t.detail.value}),this.getbasicdata(this.data.startData,this.data.endData)},onLoad:function(t){this.setData({clubId:t.clubId}),function(t){var a=new Date,e=a.getFullYear(),i=a.getMonth()+1,s=a.getDate(),n=e+"-"+(i=i<10?"0"+i.toString():i)+"-"+s;a.setMonth(a.getMonth()-1);e=a.getFullYear(),i=a.getMonth()+1,s=a.getDate();var d=e+"-"+(i=i<10?"0"+i.toString():i)+"-"+s;t.setData({startData:d,endData:n})}(this),this.getbasicdata()},getbasicdata:function(i,s){var n=this;i&&(i={kaishi:i}),s&&(s={jieshu:s}),e.posts(a.globalData.url+"xqwl-club/api/info/basicdata",t(t({id:n.data.clubId},i),s),(function(t){n.setData({Datas:t.data.data[0]})}))},onShow:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/BasicData/BasicData.js'});require("MyMatch/pages/BasicData/BasicData.js");$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'||'],[[2,'=='],[[7],[3,'currentItemMode']],[1,'G']],[[2,'=='],[[7],[3,'currentItemMode']],[1,'D']]])
Z([[2,'||'],[[2,'=='],[[7],[3,'currentItemMode']],[1,'S']],[[2,'=='],[[7],[3,'currentItemMode']],[1,'A']]])
Z([3,'idx'])
Z([3,'teamItem'])
Z([[7],[3,'teams']])
Z([3,'key'])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'currentItemMode']],[1,'G']],[[2,'=='],[[7],[3,'currentItemMode']],[1,'D']]],[[6],[[7],[3,'teamItem']],[3,'groupShow']]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'currentItemMode']],[1,'S']],[[2,'=='],[[7],[3,'currentItemMode']],[1,'A']]],[[6],[[7],[3,'teamItem']],[3,'swissShow']]])
Z([[2,'=='],[[7],[3,'currentItemMode']],[1,'G']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./MyMatch/pages/drawLots/drawLots.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var oV=_n('view')
_rz(z,oV,'class',0,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,1,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,2,e,s,gg)){oX.wxVkey=1
}
var aZ=_v()
_(oV,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,7,b3,e2,gg)){o6.wxVkey=1
}
var f7=_v()
_(o4,f7)
if(_oz(z,8,b3,e2,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,5,t1,e,s,gg,aZ,'teamItem','idx','key')
var lY=_v()
_(oV,lY)
if(_oz(z,9,e,s,gg)){lY.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/drawLots/drawLots.wxml'] = [$gwx6_XC_2, './MyMatch/pages/drawLots/drawLots.wxml'];else __wxAppCode__['MyMatch/pages/drawLots/drawLots.wxml'] = $gwx6_XC_2( './MyMatch/pages/drawLots/drawLots.wxml' );
	;__wxRoute = "MyMatch/pages/drawLots/drawLots";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/drawLots/drawLots.js";define("MyMatch/pages/drawLots/drawLots.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=getApp(),o=require("../../../utils/util");Page({data:{itemModes:[],itemId:"",lstGroupTitle:[],currentItemMode:"",mapGroupTeam:{},groupTeamCount:[],swissColumn:[],lstSwissTitle:[]},onLoad:function(t){t.title;var e=wx.getStorageSync("openId"),o=t.tournamentId,i=t.itemId,a=t.itemInfo,s=t.setsType,n=t.itemType;if(t.itemInfo){a=JSON.parse(t.itemInfo);var l=this.data.lstGroupTitle;a.groupTitles&&(l=a.groupTitles.split(","));var r=0,u=[],d=[];if(a.swissRoundCount&&a.swissRoundCount>0){if("A"==a.itemMode)r=a.swissRoundCount;else{r=1;for(var m=0;m<a.swissRoundCount;m++)r*=2}if(r<8){u.push(1);for(var p=[],h=1;h<=r;h++)p.push(null);d.push(p)}else if(r>=8&&r<=16){u.push(1),u.push(2);for(m=1;m<=2;m++){for(p=[],h=1;h<=r/2;h++)p.push(null);d.push(p)}}else if(r>16)for(m=1;m<=r/8;m++){u.push(m);for(p=[],h=1;h<=8;h++)p.push(null);d.push(p)}}console.log("swissCount = ",r),a.itemMode&&this.setData({itemInfo:a,tournamentId:o,itemId:i,lstGroupTitle:l,swissColumn:u,lstSwissTitle:d,swissCount:r,openId:e,setsType:s,itemType:n}),"INDIVIDUAL"===this.data.itemType||this.setData({type:"TEAM",itemModes:[{name:"澳洲赛",value:"A"}]}),"A"==a.itemMode?(this.setData({currentItemMode:"A"}),this.swissData()):(this.getMacthMode(),l&&l.length>0?this.groupData():r>0&&this.swissData())}},getMacthMode:function(){var t=this;o.requestGet(e.globalData.url+"xqwl-competition/api/teamInfo/getItemMode",{itemId:t.data.itemId},(function(e){t.setData({itemModes:e.data.data,currentItemMode:e.data.data[0].value})}))},itemModeTap:function(t){var e=t.currentTarget.dataset.itemmode;this.data.currentItemMode!=e&&this.setData({currentItemMode:e,toView:"inToView0"})},groupData:function(){var i=this,a=this.data.mapGroupTeam,s={itemId:i.data.itemId,tournamentId:this.data.tournamentId};o.post(e.globalData.url+"xqwl-competition/api/itemInfo/getTeamInfoList",s,(function(e){for(var o=e.data.data.infos,s=Math.ceil(o.length/i.data.lstGroupTitle.length),n=i.data.lstSwissTitle,l=[],r=1;r<=s;r++)l.push(r);for(var u=i.data.lstGroupTitle,d=0;d<u.length;d++){var m=new Array(s);a[u[d]]=m}for(var p=0;p<o.length;p++){if(o[p]=t({groupShow:!o[p].groupTitle,swissShow:!o[p].eliminationPosition},o[p]),"undefined"==o[p].groupTitle&&(o[p].groupTitle="",o[p].groupTitle=!0),o[p].groupTitle){if(console.log("i=",p),!o[p].groupPosition||0==o[p].groupPosition||o[p].groupPosition>s||o[p].groupPosition>s==null||null==a[o[p].groupTitle]){console.log("data[i].groupPosition==0"),o[p].groupTitle="",o[p].groupPosition=null,o[p].groupShow=!0;continue}var h=new Object;h.teamIndex=p,h.shortTitle=o[p].shortTitle,console.log("data[i].groupPosition-1",o[p].groupPosition-1),console.log("mapGroupTeam[data[i].groupTitle][data[i].groupPosition-1]",a),a[o[p].groupTitle][o[p].groupPosition-1]=h}if(o[p].eliminationPosition&&o[p].eliminationPosition>0&&o[p].eliminationPosition<=i.data.swissCount){var g=new Object;g.teamIndex=p,g.shortTitle=o[p].shortTitle;var c=o[p].eliminationPosition-1,w=Math.floor(c/n[0].length),T=c%n[0].length;n[w][T]=g}}i.setData({teams:o,eliminationPosition:[],groupTeamCount:l,mapGroupTeam:a,lstSwissTitle:n})}))},swissData:function(){var i=this,a={itemId:i.data.itemId,tournamentId:this.data.tournamentId};o.post(e.globalData.url+"xqwl-competition/api/itemInfo/getTeamInfoList",a,(function(e){for(var o=e.data.data.infos,a=i.data.lstSwissTitle,s=0;s<o.length;s++)if(o[s]=t({groupShow:!o[s].groupTitle,swissShow:!o[s].eliminationPosition},o[s]),o[s].eliminationPosition&&o[s].eliminationPosition>0){var n=new Object;n.teamIndex=s,n.shortTitle=o[s].shortTitle;var l=o[s].eliminationPosition-1,r=Math.floor(l/a[0].length),u=l%a[0].length;a[r][u]=n}i.setData({teams:o,eliminationPosition:[],lstSwissTitle:a})}))},selectPlayer:function(t){console.log(t);var e=this.data.curTeamObj,o=t.currentTarget.dataset.teamIndex,i=t.currentTarget.dataset.shortTitle;if(e)e.teamIndex==o?e=null:(e.teamIndex=o,e.shortTitle=i);else{var a=new Object;a.teamIndex=o,a.shortTitle=i,e=a}this.setData({curTeamObj:e})},setPlayer:function(t){console.log("设置队伍",t);var e=this.data.teams,o=this.data.currentItemMode,i=this.data.curTeamObj;if("G"==o||"D"==o){var a=this.data.mapGroupTeam,s=t.currentTarget.dataset.groupTitle,n=t.currentTarget.dataset.groupIndex;a[s][n]&&(e[a[s][n].teamIndex].groupShow=!0,e[a[s][n].teamIndex].groupTitle="",e[a[s][n].teamIndex].groupPosition=null),a[s][n]=i,i&&(e[i.teamIndex].groupShow=!1,e[i.teamIndex].groupTitle=s,e[i.teamIndex].groupPosition=n+1),this.setData({curTeamObj:null,mapGroupTeam:a,teams:e})}else if("S"==o||"A"==o){var l=this.data.lstSwissTitle,r=t.currentTarget.dataset.swissColumn,u=t.currentTarget.dataset.swissIndex;console.log("swissColumn = ",r),console.log("swissIndex = ",u),console.log("lstSwissTitle[swissColumn][swissIndex] = ",l[r][u]),l[r][u]&&(console.log("lstSwissTitle=",l),e[l[r][u].teamIndex].swissShow=!0,e[l[r][u].teamIndex].eliminationPosition=null),l[r][u]=i,i&&(e[i.teamIndex].swissShow=!1,e[i.teamIndex].eliminationPosition=l[0].length*r+u+1),this.setData({curTeamObj:null,lstSwissTitle:l,teams:e})}},clearDrawLots:function(t){var e=this.data.lstGroupTitle,o=this.data.mapGroupTeam,i=this.data.lstSwissTitle,a=this.data.currentItemMode;if("G"==a)for(var s=0;s<e.length;s++)for(var n=0;n<o[e[s]].length;n++)o[e[s]][n]=0;else if("S"==a||"A"==a)for(s=0;s<i.length;s++)for(n=0;n<i[s].length;n++)i[s][n]=null;var l=this.data.teams;for(s=0;s<l.length;s++)"G"==a?(l[s].groupShow=!0,l[s].groupTitle="",l[s].groupPosition=null):"S"!=a&&"A"!=a||(l[s].swissShow=!0,l[s].eliminationPosition=null);this.setData({mapGroupTeam:o,lstSwissTitle:i,teams:l})},saveDrawLots:function(t){for(var i=this.data.teams,a=this.data.currentItemMode,s=[],n=0;n<i.length;n++)"G"==a||"D"==a?s.push({id:i[n].id,groupTitle:i[n].groupTitle,groupPosition:i[n].groupPosition}):"S"!=a&&"A"!=a||s.push({id:i[n].id,name:i[n].name,eliminationPosition:i[n].eliminationPosition});"A"==a?o.post(e.globalData.url+"ywh-admin/api/team/saveDrawAustralia?itemId="+this.data.itemId,{tournamentId:this.data.tournamentId,itemId:this.data.itemId,optType:a,entity:s},(function(t){console.log(t),200===t.data.code&&wx.showModal({content:"保存分组成功",showCancel:!1,success:function(t){t.confirm&&wx.navigateBack({delta:1})}})})):o.post(e.globalData.url+"xqwl-integral/api/tourAdmin/drawLotsByType",{tournamentId:this.data.tournamentId,itemId:this.data.itemId,optType:a,entity:s},(function(t){200===t.data.code&&wx.showModal({content:"保存分组成功",showCancel:!1,success:function(t){t.confirm&&wx.navigateBack({delta:1})}})}))},autoDrawLots:function(t){var i=this;wx.showModal({title:"确认自动分组",content:"自动分组将清空该项目已有分组及比分数据。此操作无法恢复，请确认是否继续？",success:function(t){t.confirm?(wx.showLoading({title:"正在分组，请稍后..."}),o.requestGet(e.globalData.url+"xqwl-competition/api/itemInfo/autoGroupByItemIdNew",{tournamentId:i.data.tournamentId,itemId:i.data.itemId},(function(t){console.log(t),200==t.statusCode&&(console.log("step1"),t.data.success&&(console.log("step2"),wx.navigateBack({delta:1}))),wx.hideLoading()}))):t.cancel}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/drawLots/drawLots.js'});require("MyMatch/pages/drawLots/drawLots.js");$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadimage'])
Z([3,'cropperload'])
Z([3,'clickcut'])
Z([1,true])
Z([[7],[3,'height']])
Z([3,'image-cropper'])
Z([[7],[3,'src']])
Z(z[3])
Z([[7],[3,'width']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./MyMatch/pages/find_yourself/caijian/caijian.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var h9=_mz(z,'image-cropper',['bindimageload',0,'bindload',1,'bindtapcut',1,'disable_rotate',2,'height',3,'id',4,'imgSrc',5,'limit_move',6,'width',7],[],e,s,gg)
_(r,h9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/find_yourself/caijian/caijian.wxml'] = [$gwx6_XC_3, './MyMatch/pages/find_yourself/caijian/caijian.wxml'];else __wxAppCode__['MyMatch/pages/find_yourself/caijian/caijian.wxml'] = $gwx6_XC_3( './MyMatch/pages/find_yourself/caijian/caijian.wxml' );
	;__wxRoute = "MyMatch/pages/find_yourself/caijian/caijian";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/find_yourself/caijian/caijian.js";define("MyMatch/pages/find_yourself/caijian/caijian.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();Page({data:{src:"",width:250,height:250},onLoad:function(e){this.setData({src:e.src}),this.cropper=this.selectComponent("#image-cropper")},cropperload:function(e){console.log("cropper初始化完成")},loadimage:function(e){console.log("图片加载完成",e.detail),wx.hideLoading(),this.cropper.imgReset()},clickcut:function(e){wx.previewImage({current:e.detail.url,urls:[e.detail.url]})},submit:function(){this.cropper.getImg((function(e){console.log(e.url);var t=getCurrentPages();t[t.length-1];t[t.length-2].setData({picture:e.url}),wx.navigateBack({delta:-1})}))},quxiao:function(){wx.navigateBack({delta:-1})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/find_yourself/caijian/caijian.js'});require("MyMatch/pages/find_yourself/caijian/caijian.js");$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./MyMatch/pages/find_yourself/find_yourself.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/find_yourself/find_yourself.wxml'] = [$gwx6_XC_4, './MyMatch/pages/find_yourself/find_yourself.wxml'];else __wxAppCode__['MyMatch/pages/find_yourself/find_yourself.wxml'] = $gwx6_XC_4( './MyMatch/pages/find_yourself/find_yourself.wxml' );
	;__wxRoute = "MyMatch/pages/find_yourself/find_yourself";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/find_yourself/find_yourself.js";define("MyMatch/pages/find_yourself/find_yourself.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();Page({data:{picture:""},onReady:function(e){},btn:function(e){var i=this;wx.showActionSheet({itemList:["从手机相册选择","拍照"],success:function(e){0===e.tapIndex?i.img_w_show(0):1===e.tapIndex&&i.img_w_show(1)}})},img_w_show:function(e){0===e?wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album"],success:function(e){var i=e.tempFilePaths;wx.navigateTo({url:"../find_yourself/caijian/caijian?src="+i})}}):1===e&&wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["camera"],success:function(e){var i=e.tempFilePaths;wx.navigateTo({url:"../find_yourself/caijian/caijian?src="+i})}})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/find_yourself/find_yourself.js'});require("MyMatch/pages/find_yourself/find_yourself.js");$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./MyMatch/pages/image-cropper/image-cropper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/image-cropper/image-cropper.wxml'] = [$gwx6_XC_5, './MyMatch/pages/image-cropper/image-cropper.wxml'];else __wxAppCode__['MyMatch/pages/image-cropper/image-cropper.wxml'] = $gwx6_XC_5( './MyMatch/pages/image-cropper/image-cropper.wxml' );
	;__wxRoute = "MyMatch/pages/image-cropper/image-cropper";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/image-cropper/image-cropper.js";define("MyMatch/pages/image-cropper/image-cropper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{imgSrc:{type:String},height:{type:Number,value:200},width:{type:Number,value:200},min_width:{type:Number,value:100},min_height:{type:Number,value:100},max_width:{type:Number,value:300},max_height:{type:Number,value:300},disable_width:{type:Boolean,value:!0},disable_height:{type:Boolean,value:!0},disable_ratio:{type:Boolean,value:!1},export_scale:{type:Number,value:3},quality:{type:Number,value:1},cut_top:{type:Number,value:null},cut_left:{type:Number,value:null},canvas_top:{type:Number,value:null},canvas_left:{type:Number,value:null},img_width:{type:null,value:null},img_height:{type:null,value:null},scale:{type:Number,value:1},angle:{type:Number,value:0},min_scale:{type:Number,value:.5},max_scale:{type:Number,value:2},disable_rotate:{type:Boolean,value:!1},limit_move:{type:Boolean,value:!1}},data:{el:"image-cropper",info:wx.getSystemInfoSync(),MOVE_THROTTLE:null,MOVE_THROTTLE_FLAG:!0,INIT_IMGWIDTH:0,INIT_IMGHEIGHT:0,TIME_BG:null,TIME_CUT_CENTER:null,_touch_img_relative:[{x:0,y:0}],_flag_cut_touch:!1,_hypotenuse_length:0,_flag_img_endtouch:!1,_flag_bright:!0,_canvas_overflow:!0,_canvas_width:200,_canvas_height:200,origin_x:.5,origin_y:.5,_cut_animation:!1,_img_top:wx.getSystemInfoSync().windowHeight/2,_img_left:wx.getSystemInfoSync().windowWidth/2,watch:{width:function(t,a){t<a.data.min_width&&a.setData({width:a.data.min_width}),a._computeCutSize()},height:function(t,a){t<a.data.min_height&&a.setData({height:a.data.min_height}),a._computeCutSize()},angle:function(t,a){a._moveStop(),a.data.limit_move&&a.data.angle%90&&a.setData({angle:90*Math.round(a.data.angle/90)})},_cut_animation:function(t,a){clearTimeout(a.data._cut_animation_time),t&&(a.data._cut_animation_time=setTimeout((function(){a.setData({_cut_animation:!1})}),300))},limit_move:function(t,a){t&&(a.data.angle%90&&a.setData({angle:90*Math.round(a.data.angle/90)}),a._imgMarginDetectionScale(),!a.data._canvas_overflow&&a._draw())},canvas_top:function(t,a){a._canvasDetectionPosition()},canvas_left:function(t,a){a._canvasDetectionPosition()},imgSrc:function(t,a){a.pushImg()},cut_top:function(t,a){a._cutDetectionPosition(),a.data.limit_move&&!a.data._canvas_overflow&&a._draw()},cut_left:function(t,a){a._cutDetectionPosition(),a.data.limit_move&&!a.data._canvas_overflow&&a._draw()}}},attached:function(){this.data.info=wx.getSystemInfoSync(),this._watcher(),this.data.INIT_IMGWIDTH=this.data.img_width,this.data.INIT_IMGHEIGHT=this.data.img_height,this.setData({_canvas_height:this.data.height,_canvas_width:this.data.width}),this._initCanvas(),this.data.imgSrc&&(this.data.imgSrc=this.data.imgSrc),this._initImageSize(),this._computeCutSize(),this._cutDetectionPosition(),this._canvasDetectionPosition(),this.triggerEvent("load",{cropper:this})},methods:{upload:function(){var t=this;wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(a){var i=a.tempFilePaths[0];t.pushImg(i),wx.showLoading({title:"加载中..."})}})},getImg:function(t){var a=this;this._draw((function(){wx.canvasToTempFilePath({width:a.data.width*a.data.export_scale,height:Math.round(a.data.height*a.data.export_scale),destWidth:a.data.width*a.data.export_scale,destHeight:Math.round(a.data.height)*a.data.export_scale,fileType:"png",quality:a.data.quality,canvasId:a.data.el,success:function(i){t({url:i.tempFilePath,width:a.data.width*a.data.export_scale,height:a.data.height*a.data.export_scale})}},a)}))},setTransform:function(t){if(t){this.data.disable_rotate||this.setData({angle:t.angle?this.data.angle+t.angle:this.data.angle});var a=this.data.scale;t.scale&&(a=(a=(a=this.data.scale+t.scale)<=this.data.min_scale?this.data.min_scale:a)>=this.data.max_scale?this.data.max_scale:a),this.data.scale=a;var i=this.data.cut_left,h=this.data.cut_top;t.cutX&&(this.setData({cut_left:i+t.cutX}),this.data.watch.cut_left(null,this)),t.cutY&&(this.setData({cut_top:h+t.cutY}),this.data.watch.cut_top(null,this)),this.data._img_top=t.y?this.data._img_top+t.y:this.data._img_top,this.data._img_left=t.x?this.data._img_left+t.x:this.data._img_left,this._imgMarginDetectionScale(),this._moveDuring(),this.setData({scale:this.data.scale,_img_top:this.data._img_top,_img_left:this.data._img_left}),!this.data._canvas_overflow&&this._draw(),this._moveStop()}},setCutXY:function(t,a){this.setData({cut_top:a,cut_left:t})},setCutSize:function(t,a){this.setData({width:t,height:a}),this._computeCutSize()},setCutCenter:function(){var t=.5*(this.data.info.windowHeight-this.data.height),a=.5*(this.data.info.windowWidth-this.data.width);this.setData({_img_top:this.data._img_top-this.data.cut_top+t,cut_top:t,_img_left:this.data._img_left-this.data.cut_left+a,cut_left:a})},_setCutCenter:function(){var t=.5*(this.data.info.windowHeight-this.data.height),a=.5*(this.data.info.windowWidth-this.data.width);this.setData({cut_top:t,cut_left:a})},setWidth:function(t){this.setData({width:t}),this._computeCutSize()},setHeight:function(t){this.setData({height:t}),this._computeCutSize()},setDisableRotate:function(t){this.data.disable_rotate=t},setLimitMove:function(t){this.setData({_cut_animation:!0,limit_move:!!t})},imgReset:function(){this.setData({scale:1,angle:0,_img_top:wx.getSystemInfoSync().windowHeight/2,_img_left:wx.getSystemInfoSync().windowWidth/2})},pushImg:function(t){var a=this;t?this.setData({imgSrc:t}):this.data.imgSrc&&wx.getImageInfo({src:this.data.imgSrc,success:function(t){a.data.imageObject=t,-1==a.data.imgSrc.search(/tmp/)&&a.setData({imgSrc:t.path}),a._imgComputeSize(),a.data.limit_move&&a._imgMarginDetectionScale(),a._draw()},fail:function(t){a.setData({imgSrc:""})}})},imageLoad:function(t){var a=this;setTimeout((function(){a.triggerEvent("imageload",a.data.imageObject)}),1e3)},setScale:function(t){t&&(this.setData({scale:t}),!this.data._canvas_overflow&&this._draw())},setAngle:function(t){t&&(this.setData({_cut_animation:!0,angle:t}),this._imgMarginDetectionScale(),!this.data._canvas_overflow&&this._draw())},_initCanvas:function(){this.data.ctx||(this.data.ctx=wx.createCanvasContext("image-cropper",this))},_initImageSize:function(){if(this.data.INIT_IMGWIDTH&&"string"==typeof this.data.INIT_IMGWIDTH&&-1!=this.data.INIT_IMGWIDTH.indexOf("%")){var t=this.data.INIT_IMGWIDTH.replace("%","");this.data.INIT_IMGWIDTH=this.data.img_width=this.data.info.windowWidth/100*t}if(this.data.INIT_IMGHEIGHT&&"string"==typeof this.data.INIT_IMGHEIGHT&&-1!=this.data.INIT_IMGHEIGHT.indexOf("%")){var a=this.data.img_height.replace("%","");this.data.INIT_IMGHEIGHT=this.data.img_height=this.data.info.windowHeight/100*a}},_cutDetectionPosition:function(){var t=this,a=function(){t.data.cut_top<0&&t.setData({cut_top:0}),t.data.cut_top>t.data.info.windowHeight-t.data.height&&t.setData({cut_top:t.data.info.windowHeight-t.data.height})},i=function(){t.data.cut_left<0&&t.setData({cut_left:0}),t.data.cut_left>t.data.info.windowWidth-t.data.width&&t.setData({cut_left:t.data.info.windowWidth-t.data.width})};null==this.data.cut_top&&null==this.data.cut_left?this._setCutCenter():null!=this.data.cut_top&&null!=this.data.cut_left?(a(),i()):null!=this.data.cut_top&&null==this.data.cut_left?(a(),this.setData({cut_left:(this.data.info.windowWidth-this.data.width)/2})):null==this.data.cut_top&&null!=this.data.cut_left&&(i(),this.setData({cut_top:(this.data.info.windowHeight-this.data.height)/2}))},_canvasDetectionPosition:function(){null==this.data.canvas_top&&null==this.data.canvas_left?(this.data._canvas_overflow=!1,this.setData({canvas_top:-5e3,canvas_left:-5e3})):null!=this.data.canvas_top&&null!=this.data.canvas_left?this.data.canvas_top<-this.data.height||this.data.canvas_top>this.data.info.windowHeight?this.data._canvas_overflow=!0:this.data._canvas_overflow=!1:null!=this.data.canvas_top&&null==this.data.canvas_left?this.setData({canvas_left:0}):null==this.data.canvas_top&&null!=this.data.canvas_left&&(this.setData({canvas_top:0}),this.data.canvas_left<-this.data.width||this.data.canvas_left>this.data.info.windowWidth?this.data._canvas_overflow=!0:this.data._canvas_overflow=!1)},_imgMarginDetectionPosition:function(t){if(this.data.limit_move){var a=this.data._img_left,i=this.data._img_top,h=(t=t||this.data.scale,this.data.img_width),e=this.data.img_height;this.data.angle/90%2&&(h=this.data.img_height,e=this.data.img_width),a=this.data.cut_left+h*t/2>=a?a:this.data.cut_left+h*t/2,a=this.data.cut_left+this.data.width-h*t/2<=a?a:this.data.cut_left+this.data.width-h*t/2,i=this.data.cut_top+e*t/2>=i?i:this.data.cut_top+e*t/2,i=this.data.cut_top+this.data.height-e*t/2<=i?i:this.data.cut_top+this.data.height-e*t/2,this.setData({_img_left:a,_img_top:i,scale:t})}},_imgMarginDetectionScale:function(){if(this.data.limit_move){var t=this.data.scale,a=this.data.img_width,i=this.data.img_height;this.data.angle/90%2&&(a=this.data.img_height,i=this.data.img_width),a*t<this.data.width&&(t=this.data.width/a),i*t<this.data.height&&(t=Math.max(t,this.data.height/i)),this._imgMarginDetectionPosition(t)}},_setData:function(t){var a={};for(var i in t)this.data[i]!=t[i]&&(a[i]=t[i]);return this.setData(a),a},_imgComputeSize:function(){var t=this.data.img_width,a=this.data.img_height;this.data.INIT_IMGHEIGHT||this.data.INIT_IMGWIDTH?this.data.INIT_IMGHEIGHT&&!this.data.INIT_IMGWIDTH?t=this.data.imageObject.width/this.data.imageObject.height*this.data.INIT_IMGHEIGHT:!this.data.INIT_IMGHEIGHT&&this.data.INIT_IMGWIDTH&&(a=this.data.imageObject.height/this.data.imageObject.width*this.data.INIT_IMGWIDTH):(t=this.data.imageObject.width)/(a=this.data.imageObject.height)>this.data.width/this.data.height?(a=this.data.height,t=this.data.imageObject.width/this.data.imageObject.height*a):(t=this.data.width,a=this.data.imageObject.height/this.data.imageObject.width*t),this.setData({img_width:t,img_height:a})},_computeCutSize:function(){this.data.width>this.data.info.windowWidth?this.setData({width:this.data.info.windowWidth}):this.data.width+this.data.cut_left>this.data.info.windowWidth&&this.setData({cut_left:this.data.info.windowWidth-this.data.cut_left}),this.data.height>this.data.info.windowHeight?this.setData({height:this.data.info.windowHeight}):this.data.height+this.data.cut_top>this.data.info.windowHeight&&this.setData({cut_top:this.data.info.windowHeight-this.data.cut_top}),!this.data._canvas_overflow&&this._draw()},_start:function(t){if(this.data._flag_img_endtouch=!1,1==t.touches.length)this.data._touch_img_relative[0]={x:t.touches[0].clientX-this.data._img_left,y:t.touches[0].clientY-this.data._img_top};else{var a=Math.abs(t.touches[0].clientX-t.touches[1].clientX),i=Math.abs(t.touches[0].clientY-t.touches[1].clientY);this.data._touch_img_relative=[{x:t.touches[0].clientX-this.data._img_left,y:t.touches[0].clientY-this.data._img_top},{x:t.touches[1].clientX-this.data._img_left,y:t.touches[1].clientY-this.data._img_top}],this.data._hypotenuse_length=Math.sqrt(Math.pow(a,2)+Math.pow(i,2))}!this.data._canvas_overflow&&this._draw()},_move_throttle:function(){var t=this;if("android"==this.data.info.platform)return clearTimeout(this.data.MOVE_THROTTLE),this.data.MOVE_THROTTLE=setTimeout((function(){t.data.MOVE_THROTTLE_FLAG=!0}),25),this.data.MOVE_THROTTLE_FLAG;this.data.MOVE_THROTTLE_FLAG=!0},_move:function(t){if(!this.data._flag_img_endtouch&&this.data.MOVE_THROTTLE_FLAG){if(this.data.MOVE_THROTTLE_FLAG=!1,this._move_throttle(),this._moveDuring(),1==t.touches.length){var a=t.touches[0].clientX-this.data._touch_img_relative[0].x,i=t.touches[0].clientY-this.data._touch_img_relative[0].y;this.data._img_left=a,this.data._img_top=i,this._imgMarginDetectionPosition(),this.setData({_img_left:this.data._img_left,_img_top:this.data._img_top})}else{var h=Math.abs(t.touches[0].clientX-t.touches[1].clientX),e=Math.abs(t.touches[0].clientY-t.touches[1].clientY),s=Math.sqrt(Math.pow(h,2)+Math.pow(e,2)),d=this.data.scale*(s/this.data._hypotenuse_length),_=0;d=(d=d<=this.data.min_scale?this.data.min_scale:d)>=this.data.max_scale?this.data.max_scale:d,this.data.scale=d,this._imgMarginDetectionScale();var n=[{x:t.touches[0].clientX-this.data._img_left,y:t.touches[0].clientY-this.data._img_top},{x:t.touches[1].clientX-this.data._img_left,y:t.touches[1].clientY-this.data._img_top}];if(!this.data.disable_rotate){var c=180/Math.PI*Math.atan2(n[0].y,n[0].x)-180/Math.PI*Math.atan2(this.data._touch_img_relative[0].y,this.data._touch_img_relative[0].x),o=180/Math.PI*Math.atan2(n[1].y,n[1].x)-180/Math.PI*Math.atan2(this.data._touch_img_relative[1].y,this.data._touch_img_relative[1].x);0!=c?_=c:0!=o&&(_=o)}this.data._touch_img_relative=n,this.data._hypotenuse_length=Math.sqrt(Math.pow(h,2)+Math.pow(e,2)),this.setData({angle:this.data.angle+_,scale:this.data.scale})}!this.data._canvas_overflow&&this._draw()}},_end:function(t){this.data._flag_img_endtouch=!0,this._moveStop()},_click:function(t){var a=this;this.data.imgSrc?this._draw((function(){var i=t.detail?t.detail.x:t.touches[0].clientX,h=t.detail?t.detail.y:t.touches[0].clientY;i>=a.data.cut_left&&i<=a.data.cut_left+a.data.width&&h>=a.data.cut_top&&h<=a.data.cut_top+a.data.height&&wx.canvasToTempFilePath({width:a.data.width*a.data.export_scale,height:Math.round(a.data.height*a.data.export_scale),destWidth:a.data.width*a.data.export_scale,destHeight:Math.round(a.data.height)*a.data.export_scale,fileType:"png",quality:a.data.quality,canvasId:a.data.el,success:function(t){a.triggerEvent("tapcut",{url:t.tempFilePath,width:a.data.width*a.data.export_scale,height:a.data.height*a.data.export_scale})}},a)})):this.upload()},_draw:function(t){var a=this;if(this.data.imgSrc){var i=function(){var i=a.data.img_width*a.data.scale*a.data.export_scale,h=a.data.img_height*a.data.scale*a.data.export_scale,e=a.data._img_left-a.data.cut_left,s=a.data._img_top-a.data.cut_top;a.data.ctx.translate(e*a.data.export_scale,s*a.data.export_scale),a.data.ctx.rotate(a.data.angle*Math.PI/180),a.data.ctx.drawImage(a.data.imgSrc,-i/2,-h/2,i,h),a.data.ctx.draw(!1,(function(){t&&t()}))};this.data.ctx.width!=this.data.width||this.data.ctx.height!=this.data.height?this.setData({_canvas_height:this.data.height,_canvas_width:this.data.width},(function(){setTimeout((function(){i()}),40)})):i()}},_cutTouchMove:function(t){var a=this;if(this.data._flag_cut_touch&&this.data.MOVE_THROTTLE_FLAG){if(this.data.disable_ratio&&(this.data.disable_width||this.data.disable_height))return;this.data.MOVE_THROTTLE_FLAG=!1,this._move_throttle();var i=this.data.width,h=this.data.height,e=this.data.cut_top,s=this.data.cut_left,d=function(){i=i<=a.data.max_width?i>=a.data.min_width?i:a.data.min_width:a.data.max_width,h=h<=a.data.max_height?h>=a.data.min_height?h:a.data.min_height:a.data.max_height},_=function(){return(i>a.data.max_width||i<a.data.min_width||h>a.data.max_height||h<a.data.min_height)&&a.data.disable_ratio?(d(),!1):(d(),!0)};switch(h=this.data.CUT_START.height+(this.data.CUT_START.corner>1&&this.data.CUT_START.corner<4?1:-1)*(this.data.CUT_START.y-t.touches[0].clientY),this.data.CUT_START.corner){case 1:if(i=this.data.CUT_START.width+this.data.CUT_START.x-t.touches[0].clientX,this.data.disable_ratio&&(h=i/(this.data.width/this.data.height)),!_())return;s=this.data.CUT_START.cut_left-(i-this.data.CUT_START.width);break;case 2:if(i=this.data.CUT_START.width+this.data.CUT_START.x-t.touches[0].clientX,this.data.disable_ratio&&(h=i/(this.data.width/this.data.height)),!_())return;e=this.data.CUT_START.cut_top-(h-this.data.CUT_START.height),s=this.data.CUT_START.cut_left-(i-this.data.CUT_START.width);break;case 3:if(i=this.data.CUT_START.width-this.data.CUT_START.x+t.touches[0].clientX,this.data.disable_ratio&&(h=i/(this.data.width/this.data.height)),!_())return;e=this.data.CUT_START.cut_top-(h-this.data.CUT_START.height);break;case 4:if(i=this.data.CUT_START.width-this.data.CUT_START.x+t.touches[0].clientX,this.data.disable_ratio&&(h=i/(this.data.width/this.data.height)),!_())return}this.data.disable_width||this.data.disable_height?this.data.disable_width?this.data.disable_height||this.setData({height:h,cut_top:e}):this.setData({width:i,cut_left:s}):this.setData({width:i,cut_left:s,height:h,cut_top:e}),this._imgMarginDetectionScale()}},_cutTouchStart:function(t){var a=t.touches[0].clientX,i=t.touches[0].clientY,h=this.data.cut_top+this.data.height-30,e=this.data.cut_top+this.data.height+20,s=this.data.cut_left+this.data.width-30,d=this.data.cut_left+this.data.width+30,_=this.data.cut_top-30,n=this.data.cut_top+30,c=this.data.cut_left+this.data.width-30,o=this.data.cut_left+this.data.width+30,u=this.data.cut_top-30,l=this.data.cut_top+30,g=this.data.cut_left-30,m=this.data.cut_left+30,r=this.data.cut_top+this.data.height-30,f=this.data.cut_top+this.data.height+30,w=this.data.cut_left-30,T=this.data.cut_left+30;a>s&&a<d&&i>h&&i<e?(this._moveDuring(),this.data._flag_cut_touch=!0,this.data._flag_img_endtouch=!0,this.data.CUT_START={width:this.data.width,height:this.data.height,x:a,y:i,corner:4}):a>c&&a<o&&i>_&&i<n?(this._moveDuring(),this.data._flag_cut_touch=!0,this.data._flag_img_endtouch=!0,this.data.CUT_START={width:this.data.width,height:this.data.height,x:a,y:i,cut_top:this.data.cut_top,cut_left:this.data.cut_left,corner:3}):a>g&&a<m&&i>u&&i<l?(this._moveDuring(),this.data._flag_cut_touch=!0,this.data._flag_img_endtouch=!0,this.data.CUT_START={width:this.data.width,height:this.data.height,cut_top:this.data.cut_top,cut_left:this.data.cut_left,x:a,y:i,corner:2}):a>w&&a<T&&i>r&&i<f&&(this._moveDuring(),this.data._flag_cut_touch=!0,this.data._flag_img_endtouch=!0,this.data.CUT_START={width:this.data.width,height:this.data.height,cut_top:this.data.cut_top,cut_left:this.data.cut_left,x:a,y:i,corner:1})},_cutTouchEnd:function(t){this._moveStop(),this.data._flag_cut_touch=!1},_moveStop:function(){var t=this;clearTimeout(this.data.TIME_CUT_CENTER),this.data.TIME_CUT_CENTER=setTimeout((function(){t.data._cut_animation||t.setData({_cut_animation:!0}),t.setCutCenter()}),1e3),clearTimeout(this.data.TIME_BG),this.data.TIME_BG=setTimeout((function(){t.data._flag_bright&&t.setData({_flag_bright:!1})}),2e3)},_moveDuring:function(){clearTimeout(this.data.TIME_CUT_CENTER),clearTimeout(this.data.TIME_BG),this.data._flag_bright||this.setData({_flag_bright:!0})},_watcher:function(){var t=this;Object.keys(this.data).forEach((function(a){t._observe(t.data,a,t.data.watch[a])}))},_observe:function(t,a,i){var h=this,e=t[a];Object.defineProperty(t,a,{configurable:!0,enumerable:!0,set:function(t){e=t,i&&i(e,h)},get:function(){if(e&&-1!="_img_top|img_left||width|height|min_width|max_width|min_height|max_height|export_scale|cut_top|cut_left|canvas_top|canvas_left|img_width|img_height|scale|angle|min_scale|max_scale".indexOf(a)){var t=parseFloat(parseFloat(e).toFixed(3));return"string"==typeof e&&-1!=e.indexOf("%")&&(t+="%"),t}return e}})},_preventTouchMove:function(){}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/image-cropper/image-cropper.js'});require("MyMatch/pages/image-cropper/image-cropper.js");$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrap'])
Z([[2,'=='],[[7],[3,'isOwner']],[1,'Y']])
Z([[2,'!'],[[7],[3,'clubId']]])
Z(z[2])
Z([[2,'&&'],[1,true],[[2,'!'],[[7],[3,'clubId']]]])
Z([3,'news-box'])
Z(z[2])
Z([3,'news-content'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'list']],[[2,'!='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]],[[7],[3,'isLoading']]])
Z(z[1])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'showBtrue']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./MyMatch/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var aDB=_n('view')
_rz(z,aDB,'class',0,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,1,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,2,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,3,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(aDB,oHB)
if(_oz(z,4,e,s,gg)){oHB.wxVkey=1
}
var xIB=_n('view')
_rz(z,xIB,'class',5,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,6,e,s,gg)){oJB.wxVkey=1
}
var fKB=_n('view')
_rz(z,fKB,'class',7,e,s,gg)
var hMB=_v()
_(fKB,hMB)
var oNB=function(oPB,cOB,lQB,gg){
var tSB=_v()
_(lQB,tSB)
if(_oz(z,10,oPB,cOB,gg)){tSB.wxVkey=1
var eTB=_v()
_(tSB,eTB)
if(_oz(z,11,oPB,cOB,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
}
tSB.wxXCkey=1
return lQB
}
hMB.wxXCkey=2
_2z(z,8,oNB,e,s,gg,hMB,'item','index','index')
var cLB=_v()
_(fKB,cLB)
if(_oz(z,12,e,s,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
_(xIB,fKB)
oJB.wxXCkey=1
_(aDB,xIB)
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
_(r,aDB)
var lCB=_v()
_(r,lCB)
if(_oz(z,13,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/index/index.wxml'] = [$gwx6_XC_6, './MyMatch/pages/index/index.wxml'];else __wxAppCode__['MyMatch/pages/index/index.wxml'] = $gwx6_XC_6( './MyMatch/pages/index/index.wxml' );
	;__wxRoute = "MyMatch/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/index/index.js";define("MyMatch/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../utils/util"),n=getApp();Page({data:{follow:0,isOverShare:!1,showBtrue:!1,list:[],message:[],openId:"",switchContent:"",current:1,favoritescount:"",hasMoreData:!0,clubId:"",Nextpage:!1,isBack:!1,isLoading:!0},signup:function(t){var a=t.currentTarget.dataset.tournamentid;wx.navigateTo({url:"../sign/sign?tournamentId="+a})},zhibo:function(t){var a=t.currentTarget.dataset.tournamentid;wx.navigateTo({url:"/pages/zhibo/zhibo?tournamentId="+a})},upLoadPic:function(t){if("Y"!=!this.data.isOwner){var o=t.currentTarget.dataset.index,r=t.currentTarget.dataset.id,i=this;e.requestGet(n.globalData.url+"xqwl-competition/api/permissionlog/getPermissionLogCount",{applicationType:"TOURNAMENT",openId:this.data.openId,tournamentId:r},(function(t){t.data>0?wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(t){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:n.globalData.url+"blade-resource/oss/endpoint/check-put-file",filePath:t.tempFiles[0].path,name:"file",header:a({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){if(400===(t=JSON.parse(t.data)).code)wx.showToast({title:t.msg,icon:"none",duration:2e3});else{var a=i.data.list;a[o].bannerUrl=t.data.link,e.post(n.globalData.url+"xqwl-competition/api/tournamentInfo/update",{bannerUrl:t.data.link,id:r},(function(t){})),i.setData({list:a})}}})}}):wx.showToast({title:"您没有权限",icon:"none",duration:2e3})}))}},shouquan:function(){var t=this,a=this;wx.getSetting({success:function(e){e.authSetting["scope.userInfo"]&&(null==e.authSetting["scope.userLocation"]||e.authSetting["scope.userLocation"])?a.getList(1,t.data.clubId):t.setData({showBtrue:!0})}})},bindGetUserInfo:function(t){this.setData({userInfo:t.detail.userInfo}),t.detail.userInfo&&(this.setData({showBtrue:!1,isOverShare:!0}),this.onShow())},showRace:function(t){var a=t.currentTarget.dataset.findex;this.setData({findex:a,Nextpage:!0,isBack:!0})},editTournament:function(t){var a=t.currentTarget.dataset.tournamentId,e="../tournament/tournament?clubId="+this.data.clubId;a&&(e=e+"&tournamentId="+a),wx.navigateTo({url:e})},onLoad:function(t){var a=this;wx.showLoading({title:"加载中..."});var e=wx.getStorageSync("openId");a.setData({openId:e}),n.globalData.userInfo?a.setData({userInfo:n.globalData.userInfo,hasUserInfo:!0}):a.data.canIUse?n.userInfoReadyCallback=function(t){a.setData({userInfo:t.userInfo,hasUserInfo:!0})}:wx.getUserInfo({success:function(t){n.globalData.userInfo=t.userInfo,a.setData({userInfo:t.userInfo,hasUserInfo:!0})}}),wx.getSystemInfo({success:function(t){a.setData({height:t.windowHeight})}}),a.setData({clubId:t.clubId,isOwner:t.isOwner}),(new Object).api_name="selectindex";var o,r=t.province;r&&(r=JSON.parse(r),a.setData({province:r.name})),o=a,wx.login({success:function(t){t.code?wx.request({url:n.globalData.url+"xqwl-competition/api/getOpenId",method:"get",data:{code:t.code},header:{"content-type":"application/json"},success:function(t){wx.setStorageSync("openId",t.data.openid),n.globalData.openid=t.data.openid,o.setData({openId:t.data.openid}),o.getList(1,o.data.clubId)}}):console.log("登陆失败")}})},onHide:function(){this.setData({isBack:!0})},onShow:function(t){var a=this,o=this,r=wx.getStorageSync("openId");this.setData({openId:r,current:this.data.current});var i=this.data.current;if(o.data.isBack)for(var s=1;s<i+1;s++)this.setData({current:s}),function(t){if("1"==t)o.getList(1,o.data.clubId);else var a=setTimeout((function(){o.setData({current:t}),o.getList(t,o.data.clubId),clearTimeout(a)}),100)}(s);var d=this.data.follow,u=this.data.favoritescount,c=this.data.findex;null!=c&&(u[c]=d),this.setData({favoritescount:u}),o.data.isOverShare&&wx.login({success:function(t){var r=t.code;wx.getUserInfo({success:function(t){var i=t.userInfo,s={code:r,avatarUrl:i.avatarUrl,city:i.city,country:i.country,gender:i.gender,language:i.language,nickName:i.nickName,province:i.province};e.post(n.globalData.url+"tp-base/api/login",s,(function(t){o.setData({openid:t.data.openid}),wx.setStorageSync("openId",t.data.openid),o.setData({sId:o.data.tournamentId,openId:t.data.openid}),o.getList(1,a.data.clubId)}))},withCredentials:!0})}})},getList:function(a,o){var r=this,i={},s=this,d=wx.getStorageSync("openId");wx.setStorageSync("province",s.data.province),this.setData({openId:d}),o&&(o={clubId:o}),1===a?i=t({openId:s.data.openId,current:s.data.current},o):2===a?i=t({openId:n.globalData.openid},o):3===a?i=t({openId:s.data.openId,tags:s.data.switchContent,current:s.data.current},o):4===a&&(i=t({openId:s.data.openId},o)),e.requestGet(n.globalData.url+"xqwl-club/api/apiClubCompetition/clubTournamentInfoList",i,(function(t){s.data.isBack?function(t,a,e){var n=t.data.list,o=!0,r=t.data.current,i=a,s=t.data.currents;if("{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(o=!1,r=e.data.data.current):e.data.data.current===s?(r=e.data.data.current+1,o=!0,t.setData({isBack:!1})):e.data.data.current<e.data.data.pages&&(o=!0,r=e.data.data.current+1)),"[]"!=JSON.stringify(i))for(var d=0;d<i.length;d++)for(var u=0;u<n.length;u++)i[d].id===n[u].id&&(n[u].favoritesCount=i[d].favoritesCount,n[u].viewCounts=i[d].viewCounts);t.data.hasMoreData=o,t.setData({list:n,current:r,currents:e.data.data.current})}(r,t.data.data.records,t):function(t,a,n){var o=t.data.list,r=1,i=!0,s="",d=[];1===t.data.current&&(o=[]);var u=a;if("{}"!=JSON.stringify(n.data.data)&&(n.data.data.current===n.data.data.pages?(i=!1,r=n.data.data.current):n.data.data.current<n.data.data.pages&&(i=!0,r=n.data.data.current+1)),"[]"!=JSON.stringify(u))for(var c=0;c<u.length;c++)for(var l=0;l<o.length;l++)u[c].id===o[l].id&&o.splice(l,1);(o=o.concat(u)).forEach((function(t,a){s=e.replaceSpecialChar(t.name),t.location=e.replaceSpecialChar(t.location),t.name=s,d[a]=t.favoritesCount})),t.data.hasMoreData=i,wx.hideLoading(),""!=o&&null!=o&&"[]"!=JSON.stringify(o)&&"{}"!=JSON.stringify(o)||t.setData({noData:"暂无数据"}),t.setData({current:r,currents:n.data.data.current,list:o,favoritescount:d,isLoading:!1})}(r,t.data.data.records,t)}))},onPullDownRefresh:function(){this.setData({current:1,list:[],isBack:!1}),this.getList(3,this.data.clubId),wx.stopPullDownRefresh()},tap:function(t){var a=this,o=t.currentTarget.dataset.favoritescount,r=t.currentTarget.dataset.findex,i=t.currentTarget.dataset.id,s=a.data.favoritescount;0===o?(s[r]=1,this.setData({favoritescount:s}),e.post(n.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:"Y",openId:this.data.openId,tournamentId:i},(function(t){a.setData({current:1})}))):(s[r]=0,this.setData({favoritescount:s}),e.post(n.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:"N",openId:this.data.openId,tournamentId:i},(function(t){a.setData({current:1})})))},onReachBottom:function(){this.data.hasMoreData?this.getList(3,this.data.clubId):this.setData({hasMoreData:this.data.hasMoreData})},onShareAppMessage:function(){return{title:"鏖賽贏网球记"}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/index/index.js'});require("MyMatch/pages/index/index.js");$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isEdit']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'SYSADMIN']],[1,'Y']],[[2,'==='],[[7],[3,'TOUROWNER']],[1,'Y']]],[[2,'==='],[[7],[3,'TOURNAMENT']],[1,'Y']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./MyMatch/pages/information/information.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(r,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
oVB.wxXCkey=1
xWB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/information/information.wxml'] = [$gwx6_XC_7, './MyMatch/pages/information/information.wxml'];else __wxAppCode__['MyMatch/pages/information/information.wxml'] = $gwx6_XC_7( './MyMatch/pages/information/information.wxml' );
	;__wxRoute = "MyMatch/pages/information/information";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/information/information.js";define("MyMatch/pages/information/information.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),n=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{isEdit:!0,tempInfo:{}},editAction:function(){this.setData({isEdit:!1})},cancelBtnAction:function(){this.setData({isEdit:!0,tempInfo:{}})},saveBtnAction:function(){var o=this,e=o.data.tempInfo.infoSummary;e&&e.length>500?wx.showModal({title:"比赛说明信息太长",content:"",complete:function(t){t.cancel,t.confirm}}):(this.setData({"tournamentInfo.infoDrawSize":o.data.tempInfo.infoDrawSize,"tournamentInfo.infoFee":o.data.tempInfo.infoFee,"tournamentInfo.infoRequirement":o.data.tempInfo.infoRequirement,"tournamentInfo.infoAward":o.data.tempInfo.infoAward,"tournamentInfo.infoSummary":o.data.tempInfo.infoSummary,"tournamentInfo.infoWarning":o.data.tempInfo.infoWarning,"tournamentInfo.infoTime":o.data.tempInfo.infoTime,"tournamentInfo.infoLocation":o.data.tempInfo.infoLocation}),o.data.tournamentInfo.infoFee=100*o.data.tournamentInfo.infoFee,a.post(t.globalData.url+"ywh-admin/api/tournamentInfo/saveOrUpdate",o.data.tournamentInfo,(function(t){console.log(t),200==t.data.code?(o.setData({isEdit:!0,tempInfo:{}}),wx.navigateBack()):n.showFaileAction(t.data.msg)})))},numInputAction:function(t){var n=t.currentTarget.dataset.type,a=t.detail.value;"Size"==n?this.data.tempInfo.infoDrawSize=a:"Fee"==n?this.data.tempInfo.infoFee=a:"Request"==n&&(this.data.tempInfo.infoRequirement=a)},contentInputAction:function(t){var n=t.currentTarget.dataset.type,a=t.detail.value;"Award"==n?this.data.tempInfo.infoAward=a:"Summary"==n?this.data.tempInfo.infoSummary=a:"Warn"==n?this.data.tempInfo.infoWarning=a:"Time"==n?this.data.tempInfo.infoTime=a:"Location"==n&&(this.data.tempInfo.infoLocation=a)},onLoad:function(n){!function(n,o){a.requestGet(t.globalData.url+"xqwl-competition/api/tournamentInfo/detail",{id:o},(function(t){var o="N";"Y"==t.data.isHis&&(o="Y");var e=t.data.data;e&&(e.name=a.replaceSpecialChar(e.name),e.location=a.replaceSpecialChar(e.location)),n.setData({tournamentInfo:e,isHis:o,ACCOUNT:t.data.ACCOUNT,CREATE:t.data.CREATE,SIDELIGHTS:t.data.SIDELIGHTS,SYSADMIN:t.data.SYSADMIN,TOURNAMENT:t.data.TOURNAMENT,TOUROWNER:t.data.TOUROWNER}),console.log("that.setData----\x3e",n.data)}))}(this,n.tournamentId)},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/information/information.js'});require("MyMatch/pages/information/information.js");$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'curTabId']],[1,0]])
Z([3,'formReset'])
Z([3,'formTemplateSubmit'])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,0]])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,1]])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,2]])
Z([3,'tem_main_1'])
Z([[2,'=='],[[7],[3,'templateRegisterFlag']],[1,'Y']])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[2,'=='],[[7],[3,'curTabId']],[1,1]])
Z(z[1])
Z([3,'formSubmit'])
Z([3,'num'])
Z([[7],[3,'lstItemSets']])
Z([3,'row_2'])
Z([[2,'>'],[[7],[3,'num']],[1,0]])
Z([[2,'=='],[[7],[3,'num']],[1,0]])
Z(z[20])
Z([[7],[3,'groupItmes']])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[20])
Z([[7],[3,'jsGroupItmes']])
Z(z[22])
Z(z[23])
Z(z[24])
Z([3,'main_1'])
Z([[2,'=='],[[7],[3,'registerFlag']],[1,'Y']])
Z(z[36])
Z(z[36])
Z(z[36])
Z(z[36])
Z(z[36])
Z(z[36])
Z(z[36])
Z(z[36])
Z(z[36])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./MyMatch/pages/itemInfo/itemInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var fYB=_v()
_(r,fYB)
if(_oz(z,0,e,s,gg)){fYB.wxVkey=1
var h1B=_mz(z,'form',['bindreset',1,'bindsubmit',1],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,3,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,4,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,5,e,s,gg)){o4B.wxVkey=1
}
var l5B=_n('view')
_rz(z,l5B,'class',6,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,7,e,s,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,8,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,9,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(l5B,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(l5B,o0B)
if(_oz(z,11,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(l5B,xAC)
if(_oz(z,12,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(l5B,oBC)
if(_oz(z,13,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(l5B,fCC)
if(_oz(z,14,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(l5B,cDC)
if(_oz(z,15,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(l5B,hEC)
if(_oz(z,16,e,s,gg)){hEC.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
oBC.wxXCkey=1
fCC.wxXCkey=1
cDC.wxXCkey=1
hEC.wxXCkey=1
_(h1B,l5B)
o2B.wxXCkey=1
c3B.wxXCkey=1
o4B.wxXCkey=1
_(fYB,h1B)
}
var cZB=_v()
_(r,cZB)
if(_oz(z,17,e,s,gg)){cZB.wxVkey=1
var oFC=_mz(z,'form',['bindreset',18,'bindsubmit',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
var oHC=function(aJC,lIC,tKC,gg){
var bMC=_n('view')
_rz(z,bMC,'class',22,aJC,lIC,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,23,aJC,lIC,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,24,aJC,lIC,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(tKC,bMC)
return tKC
}
cGC.wxXCkey=2
_2z(z,21,oHC,e,s,gg,cGC,'item','num','')
var oPC=_v()
_(oFC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_n('view')
_rz(z,oVC,'class',27,hSC,cRC,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,28,hSC,cRC,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,29,hSC,cRC,gg)){aXC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
_(oTC,oVC)
return oTC
}
oPC.wxXCkey=2
_2z(z,26,fQC,e,s,gg,oPC,'item','num','')
var tYC=_v()
_(oFC,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_n('view')
_rz(z,f5C,'class',32,o2C,b1C,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,33,o2C,b1C,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,34,o2C,b1C,gg)){h7C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
_(x3C,f5C)
return x3C
}
tYC.wxXCkey=2
_2z(z,31,eZC,e,s,gg,tYC,'item','num','')
var o8C=_n('view')
_rz(z,o8C,'class',35,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,36,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,37,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(o8C,lAD)
if(_oz(z,38,e,s,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o8C,aBD)
if(_oz(z,39,e,s,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(o8C,tCD)
if(_oz(z,40,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(o8C,eDD)
if(_oz(z,41,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(o8C,bED)
if(_oz(z,42,e,s,gg)){bED.wxVkey=1
}
var oFD=_v()
_(o8C,oFD)
if(_oz(z,43,e,s,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(o8C,xGD)
if(_oz(z,44,e,s,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(o8C,oHD)
if(_oz(z,45,e,s,gg)){oHD.wxVkey=1
}
c9C.wxXCkey=1
o0C.wxXCkey=1
lAD.wxXCkey=1
aBD.wxXCkey=1
tCD.wxXCkey=1
eDD.wxXCkey=1
bED.wxXCkey=1
oFD.wxXCkey=1
xGD.wxXCkey=1
oHD.wxXCkey=1
_(oFC,o8C)
_(cZB,oFC)
}
fYB.wxXCkey=1
cZB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/itemInfo/itemInfo.wxml'] = [$gwx6_XC_8, './MyMatch/pages/itemInfo/itemInfo.wxml'];else __wxAppCode__['MyMatch/pages/itemInfo/itemInfo.wxml'] = $gwx6_XC_8( './MyMatch/pages/itemInfo/itemInfo.wxml' );
	;__wxRoute = "MyMatch/pages/itemInfo/itemInfo";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/itemInfo/itemInfo.js";define("MyMatch/pages/itemInfo/itemInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util"),a=function(e){wx.showModal({cancelColor:"cancelColor",showCancel:!1,title:"提示",content:e})},i=function(e){var t=e.data.xm_index,a=!0,i=!0,n=!0;0==t&&(a=!1,n=!1),1==t&&(n=!1),2==t&&(a=!1,i=!1),3==t&&(a=!1),4==t&&(a=!1),e.setData({hiddenGroup:a,hiddenRubberGroup:i,hiddenElimination:n,hiddenLuckyLoser:!0})},n=function(a){var i=wx.getStorageSync("openId"),n=a.data.itemInfo;"Y"==n.registerFlag&&n.itemConfig.maxPayCount&&n.itemConfig.maxPayCount>0&&(n.itemConfig.fee&&n.itemConfig.fee>0?n.itemConfig.maxRegCount=0:n.itemConfig.maxRegCount=n.itemConfig.maxPayCount),t.post(e.globalData.url+"xqwl-competition/api/teamInfo/saveItemInfo?openId="+i,n,(function(e){console.log(e),200==e.data.code?wx.showModal({content:"保存成功！",showCancel:!1,success:function(e){e.confirm&&wx.redirectTo({url:"/pages/notice/notice?id="+a.data.tournamentId})}}):wx.showModal({content:e.data.msg,showCancel:!1,success:function(e){e.confirm&&wx.navigateBack({delta:0})}})}),(function(e){console.error("加载失败"+e.errMsg)}),"正在加载...",!1)};Page({data:{templateItemVo:{itemType:"INDIVIDUAL",setsCount:1,setsTitles:"第一盘",setsType:"S",itemMode:"G+S",swissRoundCount:0,swissEliminationRoundCount:0,registerFlag:"N",isFree:"Y",itemConfig:{fieldName:"M",fieldIdcard:"M",fieldMobile:"M",maxRegCount:0,maxPayCount:0,vendorId:"WQJ",vendorName:"网球记",fee:0,feeType:"N",needApplyConfirm:"N"}},itemInfo:{itemType:"INDIVIDUAL",setsCount:1,setsTitles:"第一盘",setsType:"S",itemMode:"G+S",swissRoundCount:0,swissEliminationRoundCount:0,registerFlag:"N",isFree:"Y",itemConfig:{fieldName:"M",fieldIdcard:"M",fieldMobile:"M",maxRegCount:0,maxPayCount:0,vendorId:"WQJ",vendorName:"网球记",fee:0,feeType:"N",needApplyConfirm:"N"}},selType:"TEAM",disabled:!1,individalCheck:!1,teamCheck:!0,xm_array:[{id:0,value:"G+S",name:"小组赛+淘汰赛"},{id:1,value:"S",name:"淘汰赛"},{id:2,value:"G+R",name:"小组赛+决胜小组赛"},{id:3,value:"G",name:"小组赛"},{id:4,value:"D",name:"单招考试"}],itemType_array:[{id:0,value:"TEAM",name:"团体赛"},{id:1,value:"MS",name:"男子单打"},{id:2,value:"WS",name:"女子单打"},{id:3,value:"DS",name:"不限性别单打"},{id:4,value:"MD",name:"男子双打"},{id:5,value:"WD",name:"女子双打"},{id:6,value:"DD",name:"混合双打"},{id:7,value:"ND",name:"不限性别双打"}],itemType_index:3,endDate:"",registerFlag:"N",lstItemSets:[{txt:"第一盘",idx:0}],setTypeDataArray:[{id:0,value:"S",name:"单打"},{id:1,value:"D",name:"双打"}],groupItmes:[{txt:"A组"}],groupXs:0,groupxs_array:[{id:0,value:"3",name:"3人"},{id:1,value:"4",name:"4人"},{id:2,value:"5",name:"5人"},{id:3,value:"6",name:"6人"}],jsGroupXs:0,jsGroupItmes:[{txt:""}],swissRoundIndex:0,swissEliminationRoundIndex:0,luckyloserRoundCount:0,swiss_array:[{id:0,value:"0",name:"无"},{id:1,value:"1",name:"2签（一轮）"},{id:2,value:"2",name:"4签（二轮）"},{id:3,value:"3",name:"8签（三轮）"},{id:4,value:"4",name:"16签（四轮）"},{id:5,value:"5",name:"32签（五轮）"},{id:6,value:"6",name:"64签（六轮）"},{id:7,value:"7",name:"128签（七轮）"},{id:8,value:"8",name:"256签（八轮）"},{id:9,value:"9",name:"512签（九轮）"}],swissElimination_array:[{id:0,value:"1",name:"前2名（一轮）"},{id:1,value:"2",name:"前4名（二轮）"},{id:2,value:"3",name:"前8名（三轮）"},{id:3,value:"4",name:"前16名（四轮）"},{id:4,value:"5",name:"前32名（五轮）"}],hiddenGroup:!0,hiddenRubberGroup:!0,hiddenElimination:!0,hiddenLuckyLoser:!0,curTabId:0,hiddenNav:!1,tournamentId:null,itemTemplates:[],selectedRadio:!1,selectedRadioValue:"",teamDoubles:"",teamSingles:"",teams:"",templateRegisterFlag:"N",templateEndDate:"",templateEndTime:"",indexItemType:0,arrayItemType:[{label:"请选择",value:"-1"},{label:"4",value:"4"},{label:"8",value:"8"},{label:"9",value:"9"},{label:"12",value:"12"},{label:"16",value:"16"},{label:"24",value:"24"},{label:"32",value:"32"}],itemTemplateId:null,itemTypeClass:0,itemType:"TEAM",indexRegion:0,arrayRegion:[{label:"团体赛",value:"TEAM"},{label:"男单",value:"MS"},{label:"女单",value:"WS"},{label:"混单",value:"DS"},{label:"男双",value:"MD"},{label:"女双",value:"WD"},{label:"混双",value:"ND"}],defaultTemplateIndex:0},globalData:{userInfo:null,sessionCode:null},xmTypeChange:function(e){this.setData({selType:e.detail.value})},xm_bindPickerChange:function(e){this.setData({xm_index:e.detail.value}),i(this)},itemType_bindPickerChange:function(e){this.setData({itemType_index:e.detail.value})},bindDateChange:function(e){var t=e.target.dataset.type,a=e.detail.value;"S"==t?this.setData({startDate:a}):this.setData({endDate:a})},bindTimeChange:function(e){var t=e.target.dataset.type,a=e.detail.value;"S"==t?this.setData({startTime:a}):this.setData({endTime:a})},templateBindDateChange:function(e){var t=e.target.dataset.type,a=e.detail.value;"S"==t?this.setData({templateStartDate:a}):this.setData({templateEndDate:a})},templateBindTimeChange:function(e){var t=e.target.dataset.type,a=e.detail.value;"S"==t?this.setData({templateStartTime:a}):this.setData({templateEndTime:a})},addItem:function(){this.data.lstItemSets.push({txt:"",idx:0}),this.setData({lstItemSets:this.data.lstItemSets})},minItem:function(e){this.data.lstItemSets.splice(e.target.dataset.num,1),this.setData({lstItemSets:this.data.lstItemSets})},pcTextChange:function(e){this.data.lstItemSets[e.target.dataset.num].txt=e.detail.value},bindPcPickerChange:function(e){this.data.lstItemSets[e.target.dataset.num].idx=e.detail.value,this.setData({lstItemSets:this.data.lstItemSets})},xzTextChange:function(e){this.data.groupItmes[e.target.dataset.num].txt=e.detail.value},bindXzPickerChange:function(e){this.setData({groupXs:e.detail.value})},addXiaozu:function(){this.data.groupItmes.push({txt:""}),this.setData({groupItmes:this.data.groupItmes})},minXiaozu:function(e){this.data.groupItmes.splice(e.target.dataset.num,1),this.setData({groupItmes:this.data.groupItmes})},jsXzTextChange:function(e){this.data.jsGroupItmes[e.target.dataset.num].txt=e.detail.value},bindJsXzPickerChange:function(e){this.setData({jsGroupXs:e.detail.value})},addJsXiaozu:function(){this.data.jsGroupItmes.push({txt:""}),this.setData({jsGroupItmes:this.data.jsGroupItmes})},minJsXiaozu:function(e){this.data.jsGroupItmes.splice(e.target.dataset.num,1),this.setData({jsGroupItmes:this.data.jsGroupItmes})},bindSwissRoundPickerChange:function(e){this.setData({swissRoundIndex:e.detail.value})},bindSwissEliminationRoundPickerChange:function(e){this.setData({swissEliminationRoundIndex:e.detail.value})},bindLuckyloserRoundPickerChange:function(e){this.setData({luckyloserRoundCount:e.detail.value})},regFlagChange:function(e){var t=this,a=this.data.registerFlag;"Y"==(a="N"==a?"Y":"N")?wx.showModal({title:"在线报名允许报名人在报名截止前申请全额退款，请确认同意",content:"",confirmColor:"#2ab08b",success:function(e){e.confirm?a="Y":e.cancel&&(a="N"),t.setData({registerFlag:a})}}):t.setData({registerFlag:a})},templateRegFlagChange:function(e){var t=this,a=this.data.templateRegisterFlag;"Y"==(a="N"==a?"Y":"N")?wx.showModal({title:"在线报名允许报名人在报名截止前申请全额退款，请确认同意",content:"",confirmColor:"#2ab08b",success:function(e){e.confirm?a="Y":e.cancel&&(a="N"),t.setData({templateRegisterFlag:a})}}):t.setData({templateRegisterFlag:a})},formSubmit:function(e){if(!this.data.disabled){this.setData({disabled:!0}),console.log("form发生了submit事件，携带数据为：",e.detail.value);var t=e.detail.value.itemName,i="";t||(i+="请输入项目名称；");var l=e.detail.value.itemType;l||(i+="请输入项目类型；");var s=e.detail.value.itemMode;s||(i+="请输入比赛模式；");var d=e.detail.value.swissRoundCount,o=e.detail.value.swissEliminationRoundCount;("S"==s||"G+S"==s)&&d<o&&(i+="淘汰赛决出名次数不能超过首轮签位数；");var u,m,r=0,g=new Array,f=new Array;this.data.lstItemSets&&0!=this.data.lstItemSets.length||(i+="至少要设置一盘；");for(var v=0;v<this.data.lstItemSets.length;v++)null!=this.data.lstItemSets[v].txt&&""!=this.data.lstItemSets[v].txt||(i=i+"第"+(v+1)+"盘名称不能为空；"),g[v]=this.data.lstItemSets[v].txt,f[v]=0==this.data.lstItemSets[v].idx?"S":"D",r++;u=g.join(","),m=f.join(",");var c,p=new Array;for(v=0;v<this.data.groupItmes.length;v++)p[v]=this.data.groupItmes[v].txt;c=p.join(",");var h,I=new Array;for(v=0;v<this.data.jsGroupItmes.length;v++)I[v]=this.data.jsGroupItmes[v].txt;h=I.join(",");var D=this.data.itemInfo;D.name=t,D.tournamentId=this.data.tournamentId,D.itemType=l,D.itemMode=s,D.setsCount=r,D.setsTitles=u,D.setsType=m,D.groupTitles=c,D.rubberGroupTitles=h,D.swissRoundCount=d,D.swissEliminationRoundCount="0"==d?0:d-o;var T=e.detail.value.registerFlag;if(D.registerFlag=T,"Y"==T){var C=e.detail.value.fieldMemo1,y=e.detail.value.fieldMemoName1,x=e.detail.value.fieldMemo2,M=e.detail.value.fieldMemoName2,b=e.detail.value.fieldMemo3,w=e.detail.value.fieldMemoName3,S=e.detail.value.startDate,R=e.detail.value.startTime?e.detail.value.startTime:"00:00",N=e.detail.value.endDate,G=e.detail.value.endTime?e.detail.value.endTime:"00:00";C&&!y&&(i+="请输入报名信息项一标题；"),x&&!M&&(i+="请输入报名信息项二标题；"),b&&!w&&(i+="请输入报名信息项三标题；"),S||(i+="请选择报名开始日期；"),R||(R="00:00"),N||(i+="请选择报名截止日期；"),G||(G="00:00");var F=e.detail.value.fee,k=D.itemConfig,E=e.detail.value.maxRegCount,A=e.detail.value.maxPayCount,P=D.registerFlag,_=e.detail.value.fieldIdcard,j=e.detail.value.fieldMobile;k.itemType=this.data.itemType_array[this.data.itemType_index].value,D.regItemType=this.data.itemType_array[this.data.itemType_index].value,k.fee=100*F,k.maxRegCount=E,k.maxPayCount=A,k.openFlag=P,k.startDate=S+" "+R,k.endDate=N+" "+G,console.log("itemConfig.endDate = "+k.endDate),k.fieldIdcard=_?"M":"O",k.fieldMobile=j?"M":"O",k.fieldMemoName1=y,k.fieldMemo1=y?C?"M":"O":"H",k.fieldMemoName2=M,k.fieldMemo2=M?x?"M":"O":"H",k.fieldMemoName3=w,k.fieldMemo3=w?b?"M":"O":"H"}if(i)return this.setData({disabled:!1}),void a(i);this.setData({itemInfo:D}),n(this)}},formReset:function(){console.log("form发生了reset事件")},deleteClick:function(e){var t=this;wx.showModal({title:"删除确认",content:"删除项目分类会导致该项目分类下的所有参赛队伍/人员、比赛数据被清空，请确认是否继续？",success:function(e){if(e.confirm){var a=t.data.itemInfo;a.delFlag="1",a.itemConfig&&(a.itemConfig.delFlag="1"),n(t)}else e.cancel}})},onLoad:function(a){var n=this,l=a.tournamentId,s=a.itemId;n.setData({tournamentId:l,itemId:s}),null!=s&&""!=s?(n.setData({hiddenNav:!0}),n.switch(),function(a){t.requestGet(e.globalData.url+"xqwl-competition//api/teamInfo/getItemInfoById",{itemId:a.data.itemId,tournamentId:a.data.tournamentId},(function(e){console.log(e);var t=e.data.data,n=6,l=t.itemConfig.itemType;t.itemConfig&&(t.itemConfig.fieldIdcard="M"),"TEAM"==l?n=0:"MS"==l?n=1:"WS"==l?n=2:"DS"==l?n=3:"MD"==l?n=4:"WD"==l?n=5:"DD"==l?n=6:"ND"==l&&(n=7),a.setData({itemInfo:t,endDate:t.itemConfig.endDate,registerFlag:t.registerFlag,itemType_index:n});var s=t.itemMode,d=0;"G+S"==s&&(d=0),"S"==s&&(d=1),"G+R"==s&&(d=2),"G"==s&&(d=3),"D"==s&&(d=4),a.setData({xm_index:d});var o=t.setsTitles,u=t.setsType;if(null!=o&&null!=u){var m=new Array,r=new Array;if(m=o.split(","),r=u.split(","),m.length==r.length){a.data.lstItemSets=[];for(var g=0;g<m.length;g++)console.info("set"+g+" title :"+m[g]),a.data.lstItemSets.push({txt:m[g],idx:"S"==r[g]?0:1});a.setData({lstItemSets:a.data.lstItemSets})}}var f=t.groupTitles;if(null!=f){var v=new Array;v=f.split(","),a.data.groupItmes=[];for(g=0;g<v.length;g++)a.data.groupItmes.push({txt:v[g]});a.setData({groupItmes:a.data.groupItmes})}var c=t.groupTeamCount;if(null!=c)for(g=0;g<a.data.groupxs_array.length;g++)if(c==a.data.groupxs_array[g].value){a.setData({groupXs:g});break}var p=t.rubberGroupTitles;if(null!=p){var h=new Array;h=p.split(","),a.data.jsGroupItmes=[];for(g=0;g<h.length;g++)a.data.jsGroupItmes.push({txt:h[g]});a.setData({jsGroupItmes:a.data.jsGroupItmes})}var I=t.rubberGroupTeamCount;if(null!=I)for(g=0;g<a.data.groupxs_array.length;g++)if(I==a.data.groupxs_array[g].value){a.setData({jsGroupXs:g});break}var D=t.swissRoundCount;null!=D&&a.setData({swissRoundIndex:D});var T=t.swissEliminationRoundCount;null!=T&&a.setData({swissEliminationRoundIndex:D-T-1});var C=t.luckyloserRoundCount;if(null!=C&&a.setData({luckyloserRoundCount:C}),t.itemConfig){if(t.itemConfig.startDate){var y=t.itemConfig.startDate.split(" ");a.setData({startDate:y[0],startTime:y[1].substr(0,5)})}if(t.itemConfig.endDate){y=t.itemConfig.endDate.split(" ");a.setData({endDate:y[0],endTime:y[1].substr(0,5)})}}i(a)}),(function(e){console.error("加载失败"+e.errMsg)}),"正在加载...",!1)}(n)):(n.setData({xm_index:0}),i(n)),wx.getSystemInfo({success:function(e){n.setData({windowHeight:e.windowHeight})}});var d=n.data.windowHeight-110;n.setData({tbodyHeight:d.toFixed(0),halfTbodyHeight:.6*d.toFixed(0)})},onReady:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},bindPickerChangeItemType:function(e){var t=e.detail.value,a=this.data.arrayItemType[t].value;this.getTemplate(a),this.setData({indexItemType:e.detail.value})},bindPickerChangeRegion:function(e){var t=e.detail.value,a=this.data.itemType_array[t].value;this.setData({indexRegion:e.detail.value,itemType:a}),"TEAM"==a?this.setData({itemTypeClass:0}):"MS"==a||"WS"==a||"DS"==a?this.setData({itemTypeClass:1}):"MD"!=a&&"WD"!=a&&"DD"!=a&&"ND"!=a||this.setData({itemTypeClass:2})},bindPickerChangeTemplate:function(e){this.setData({defaultTemplateIndex:e.detail.value})},bindtapRadio:function(e){for(var t=e.currentTarget.dataset.id,a=this.data.itemTemplates,i=0;i<a.length;i++)t===a[i].id?a[i].checked=!a[i].checked:a[i].checked=!1;this.setData({itemTemplates:a}),this.setData({itemTemplateId:null});for(i=0;i<a.length;i++)a[i].checked&&this.setData({itemTemplateId:a[i].id})},gotoHelp:function(e){var a=e.currentTarget.dataset.id;t.gotoHelp(a)},gotoLegendUrl:function(e){var t=[];t.push(e.currentTarget.dataset.id),wx.previewImage({urls:t})},formTemplateSubmit:function(i){if(!this.data.disabled){this.setData({disabled:!0});var n=this,l=wx.getStorageSync("openId"),s=i.detail.value.name,d=this.data.itemType,o=i.detail.value.teamNum,u=this.data.itemTemplateId,m="",r=this.data.arrayItemType[o].value;if(null!=s&&""!=s||(m+="请填写项目名称；"),r<0){var g="";0==this.data.itemTypeClass?g="请填写正确的参赛队伍数":1==this.data.itemTypeClass?g="请填写正确的选手人数":2==this.data.itemTypeClass&&(g="请填写正确的选手对数"),m=m+g+"；"}null!=u&&""!=u||(m+="请选择项目模板；");var f={tournamentId:this.data.tournamentId,name:s,itemType:d,teamNum:r,id:u},v=this.data.tournamentId,c=this.data.templateItemVo,p=i.detail.value.templateRegisterFlag;if(c.registerFlag=p,"Y"==p){var h=i.detail.value.fieldMemo1,I=i.detail.value.fieldMemoName1,D=i.detail.value.fieldMemo2,T=i.detail.value.fieldMemoName2,C=i.detail.value.fieldMemo3,y=i.detail.value.fieldMemoName3,x=i.detail.value.templateStartDate,M=i.detail.value.templateStartTime?i.detail.value.templateStartTime:"00:00",b=i.detail.value.templateEndDate,w=i.detail.value.templateEndTime?i.detail.value.templateEndTime:"00:00";h&&!I&&(m+="请输入报名信息项一标题；"),D&&!T&&(m+="请输入报名信息项二标题；"),C&&!y&&(m+="请输入报名信息项三标题；"),x||(m+="请选择报名开始日期；"),M||(w="00:00"),b||(m+="请选择报名截止日期；"),w||(w="00:00");var S=i.detail.value.fee,R=c.itemConfig,N=r,G=i.detail.value.maxPayCount,F=c.registerFlag,k=i.detail.value.fieldIdcard,E=i.detail.value.fieldMobile;R.itemType=d,c.regItemType=d,R.fee=100*S,R.maxRegCount=N,R.maxPayCount=G,R.openFlag=F,R.startDate=x+" "+M,R.endDate=b+" "+w,R.fieldIdcard=k?"M":"O",R.fieldMobile=E?"M":"O",R.fieldMemoName1=I,R.fieldMemo1=I?h?"M":"O":"H",R.fieldMemoName2=T,R.fieldMemo2=T?D?"M":"O":"H",R.fieldMemoName3=y,R.fieldMemo3=y?C?"M":"O":"H"}if(m)return n.setData({disabled:!1}),void a(m);f.itemConfig=c.itemConfig,f.registerFlag=p,t.post(e.globalData.url+"tp-base/api/touritemtemplate/saveItemAndReg?openId="+l,f,(function(e){200==e.data.code?wx.showModal({content:"保存成功！",showCancel:!1,success:function(e){e.confirm&&wx.redirectTo({url:"/pages/notice/notice?id="+v})}}):wx.showModal({content:"使用项目模板快速添加比赛项目失败，跳转到自定义方式页面",success:function(e){e.confirm&&n.switch()}})}))}},switch:function(e){var t=this.data.curTabId;t=0==t?1:0,this.setData({curTabId:t})},getTemplate:function(a){var i=this,n={};null!=a&&null!=a&&(n={teamCount:a}),t.requestGet(e.globalData.url+"tp-base/api/touritemtemplate/list",n,(function(e){i.setData({itemTemplates:e.data.data.records})}))}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/itemInfo/itemInfo.js'});require("MyMatch/pages/itemInfo/itemInfo.js");$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formReset'])
Z([3,'formSubmit'])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,0]])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,1]])
Z([[2,'=='],[[7],[3,'itemTypeClass']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./MyMatch/pages/itemtemplate/itemtemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var cJD=_mz(z,'form',['bindreset',0,'bindsubmit',1],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,2,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,3,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(cJD,cMD)
if(_oz(z,4,e,s,gg)){cMD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
cMD.wxXCkey=1
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/itemtemplate/itemtemplate.wxml'] = [$gwx6_XC_9, './MyMatch/pages/itemtemplate/itemtemplate.wxml'];else __wxAppCode__['MyMatch/pages/itemtemplate/itemtemplate.wxml'] = $gwx6_XC_9( './MyMatch/pages/itemtemplate/itemtemplate.wxml' );
	;__wxRoute = "MyMatch/pages/itemtemplate/itemtemplate";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/itemtemplate/itemtemplate.js";define("MyMatch/pages/itemtemplate/itemtemplate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util");Page({data:{curTabId:0,tournamentId:null,itemTemplates:[],selectedRadio:!1,selectedRadioValue:"",teamDoubles:"",teamSingles:"",teams:"",itemTemplateId:null,indexItemType:0,arrayItemType:[{label:"请选择",value:"-1"},{label:"4",value:"4"},{label:"8",value:"8"},{label:"9",value:"9"},{label:"12",value:"12"},{label:"16",value:"16"},{label:"24",value:"24"},{label:"32",value:"32"}],itemTypeClass:0,itemType:"TEAM",indexRegion:0,arrayRegion:[{label:"团体赛",value:"TEAM"},{label:"男单",value:"MS"},{label:"女单",value:"WS"},{label:"混单",value:"DS"},{label:"男双",value:"MD"},{label:"女双",value:"WD"},{label:"混双",value:"ND"}],defaultTemplateIndex:0},onLoad:function(e){var t=this,a=e.tournamentId;t.setData({tournamentId:a}),wx.getSystemInfo({success:function(e){t.setData({windowHeight:e.windowHeight})}});var i=t.data.windowHeight-110;t.setData({tbodyHeight:i.toFixed(0),halfTbodyHeight:.6*i.toFixed(0)}),this.getTemplate()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},radioChange:function(e){},bindPickerChangeItemType:function(e){var t=e.detail.value,a=this.data.arrayItemType[t].value;this.getTemplate(a),this.setData({indexItemType:e.detail.value})},bindPickerChangeRegion:function(e){var t=e.detail.value,a=this.data.arrayRegion[t].value;this.setData({indexRegion:e.detail.value,itemType:a}),"TEAM"==a?this.setData({itemTypeClass:0}):"MS"==a||"WS"==a||"DS"==a?this.setData({itemTypeClass:1}):"MD"!=a&&"WD"!=a&&"ND"!=a||this.setData({itemTypeClass:2})},bindPickerChangeTemplate:function(e){this.setData({defaultTemplateIndex:e.detail.value})},bindtapRadio:function(e){for(var t=e.currentTarget.dataset.id,a=this.data.itemTemplates,i=0;i<a.length;i++)t===a[i].id?a[i].checked=!a[i].checked:a[i].checked=!1;this.setData({itemTemplates:a}),this.setData({itemTemplateId:null});for(i=0;i<a.length;i++)a[i].checked&&this.setData({itemTemplateId:a[i].id})},gotoLegendUrl:function(e){var t=[];t.push(e.currentTarget.dataset.id),wx.previewImage({urls:t})},formSubmit:function(a){var i=a.detail.value.name,n=this.data.itemType,l=a.detail.value.teamNum,o=this.data.itemTemplateId,s=this.data.arrayItemType[l].value;if(null==i||""==i)return wx.showToast({title:"请填写项目名称",icon:"none",duration:1500}),!1;if(s<0){var u="";return 0==this.data.itemTypeClass?u="请填写正确的参赛队伍数":1==this.data.itemTypeClass?u="请填写正确的选手人数":2==this.data.itemTypeClass&&(u="请填写正确的选手对数"),wx.showToast({title:u,icon:"none",duration:1500}),!1}if(null==o||""==o)return wx.showToast({title:"请选择项目模板",icon:"none",duration:1500}),!1;var d={tournamentId:this.data.tournamentId,name:i,itemType:n,teamNum:s,id:o},r=this.data.tournamentId;t.requestGet(e.globalData.url+"tp-base/api/touritemtemplate/saveItem",d,(function(e){200==e.data.code?wx.showModal({content:"保存成功！",showCancel:!1,success:function(e){e.confirm&&wx.redirectTo({url:"/pages/notice/notice?id="+r})}}):wx.showModal({content:"使用项目模板快速添加比赛项目失败，跳转到自定义方式页面",success:function(e){e.confirm&&wx.redirectTo({url:"/MyMatch/pages/itemInfo/itemInfo?tournamentId="+r})}})}))},switch:function(e){0==this.data.curTabId?wx.redirectTo({url:"/MyMatch/pages/itemInfo/itemInfo?tournamentId="+this.data.tournamentId}):1==this.data.curTabId&&wx.redirectTo({url:"/MyMatch/pages/itemtemplate/itemtemplate?tournamentId="+this.data.tournamentId})},getTemplate:function(a){var i=this,n={};null!=a&&null!=a&&(n={teamCount:a}),t.requestGet(e.globalData.url+"tp-base/api/touritemtemplate/list",n,(function(e){i.setData({itemTemplates:e.data.data.records})}))}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/itemtemplate/itemtemplate.js'});require("MyMatch/pages/itemtemplate/itemtemplate.js");$gwx6_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_10 || [];
function gz$gwx6_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'topScoreContentBg'])
Z([3,'topScoreContentCell'])
Z([3,'topScoreContentBgL'])
Z([[6],[[7],[3,'t1Info']],[3,'t1AName']])
Z([[6],[[7],[3,'t1Info']],[3,'t1BName']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'t1Info']],[3,'t1AName']]],[[2,'!'],[[6],[[7],[3,'t1Info']],[3,'t1BName']]]])
Z([[6],[[6],[[7],[3,'gameData']],[3,'t1']],[3,'detail']])
Z([3,'index'])
Z([[7],[3,'item']])
Z(z[1])
Z([3,'margin-top:20rpx;'])
Z(z[2])
Z([[6],[[7],[3,'t2Info']],[3,'t2AName']])
Z([[6],[[7],[3,'t2Info']],[3,'t2BName']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'t2Info']],[3,'t2AName']]],[[2,'!'],[[6],[[7],[3,'t2Info']],[3,'t2BName']]]])
Z([[6],[[6],[[7],[3,'gameData']],[3,'t2']],[3,'detail']])
Z(z[7])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'robScore']],[1,0]])
Z([3,'technicalStaBg'])
Z([[2,'!'],[[7],[3,'show']]])
Z([[7],[3,'show']])
Z([3,'staDataBg'])
Z([3,'staData'])
Z([3,'staUserBg'])
Z(z[3])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'gameData']],[3,'win']],[1,1]])
Z(z[22])
Z(z[23])
Z(z[12])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'gameData']],[3,'win']],[1,2]])
Z(z[20])
Z(z[20])
Z([[2,'>'],[[6],[[7],[3,'faqiu']],[3,'length']],[1,0]])
Z(z[20])
Z([[2,'>'],[[6],[[7],[3,'jieqiu']],[3,'length']],[1,0]])
Z(z[20])
Z([[2,'>'],[[6],[[7],[3,'fenshu']],[3,'length']],[1,0]])
Z(z[20])
Z([[2,'>'],[[6],[[7],[3,'jushu']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_10=true;
var x=['./MyMatch/pages/liveScoreBoard/liveScoreBoard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_10_1()
var oTD=_n('view')
_rz(z,oTD,'class',0,e,s,gg)
var xUD=_n('view')
_rz(z,xUD,'class',1,e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'class',2,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,3,e,s,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,4,e,s,gg)){cXD.wxVkey=1
}
var hYD=_v()
_(oVD,hYD)
if(_oz(z,5,e,s,gg)){hYD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
hYD.wxXCkey=1
_(xUD,oVD)
var oZD=_v()
_(xUD,oZD)
var c1D=function(l3D,o2D,a4D,gg){
var e6D=_v()
_(a4D,e6D)
if(_oz(z,8,l3D,o2D,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
return a4D
}
oZD.wxXCkey=2
_2z(z,6,c1D,e,s,gg,oZD,'item','index','index')
_(oTD,xUD)
var b7D=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var o8D=_n('view')
_rz(z,o8D,'class',11,e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,12,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(o8D,o0D)
if(_oz(z,13,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(o8D,fAE)
if(_oz(z,14,e,s,gg)){fAE.wxVkey=1
}
x9D.wxXCkey=1
o0D.wxXCkey=1
fAE.wxXCkey=1
_(b7D,o8D)
var cBE=_v()
_(b7D,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_v()
_(oFE,aHE)
if(_oz(z,17,cEE,oDE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
return oFE
}
cBE.wxXCkey=2
_2z(z,15,hCE,e,s,gg,cBE,'item','index','index')
_(oTD,b7D)
_(r,oTD)
var tIE=_n('view')
_rz(z,tIE,'class',18,e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,19,e,s,gg)){eJE.wxVkey=1
}
var bKE=_v()
_(tIE,bKE)
if(_oz(z,20,e,s,gg)){bKE.wxVkey=1
var oLE=_n('view')
_rz(z,oLE,'class',21,e,s,gg)
var xME=_n('view')
_rz(z,xME,'class',22,e,s,gg)
var fOE=_n('view')
_rz(z,fOE,'class',23,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,24,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,25,e,s,gg)){hQE.wxVkey=1
}
cPE.wxXCkey=1
hQE.wxXCkey=1
_(xME,fOE)
var oNE=_v()
_(xME,oNE)
if(_oz(z,26,e,s,gg)){oNE.wxVkey=1
}
oNE.wxXCkey=1
_(oLE,xME)
var oRE=_n('view')
_rz(z,oRE,'class',27,e,s,gg)
var oTE=_n('view')
_rz(z,oTE,'class',28,e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,29,e,s,gg)){lUE.wxVkey=1
}
var aVE=_v()
_(oTE,aVE)
if(_oz(z,30,e,s,gg)){aVE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,31,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
_(oLE,oRE)
_(bKE,oLE)
}
eJE.wxXCkey=1
bKE.wxXCkey=1
_(r,tIE)
var lOD=_v()
_(r,lOD)
if(_oz(z,32,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(r,aPD)
if(_oz(z,33,e,s,gg)){aPD.wxVkey=1
var tWE=_v()
_(aPD,tWE)
if(_oz(z,34,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
}
var tQD=_v()
_(r,tQD)
if(_oz(z,35,e,s,gg)){tQD.wxVkey=1
var eXE=_v()
_(tQD,eXE)
if(_oz(z,36,e,s,gg)){eXE.wxVkey=1
}
eXE.wxXCkey=1
}
var eRD=_v()
_(r,eRD)
if(_oz(z,37,e,s,gg)){eRD.wxVkey=1
var bYE=_v()
_(eRD,bYE)
if(_oz(z,38,e,s,gg)){bYE.wxVkey=1
}
bYE.wxXCkey=1
}
var bSD=_v()
_(r,bSD)
if(_oz(z,39,e,s,gg)){bSD.wxVkey=1
var oZE=_v()
_(bSD,oZE)
if(_oz(z,40,e,s,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
}
lOD.wxXCkey=1
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
bSD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/liveScoreBoard/liveScoreBoard.wxml'] = [$gwx6_XC_10, './MyMatch/pages/liveScoreBoard/liveScoreBoard.wxml'];else __wxAppCode__['MyMatch/pages/liveScoreBoard/liveScoreBoard.wxml'] = $gwx6_XC_10( './MyMatch/pages/liveScoreBoard/liveScoreBoard.wxml' );
	;__wxRoute = "MyMatch/pages/liveScoreBoard/liveScoreBoard";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/liveScoreBoard/liveScoreBoard.js";define("MyMatch/pages/liveScoreBoard/liveScoreBoard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,s=require("../../../utils/fdUtil"),a=require("../../../utils/request");Page({data:{pageParam:{},matchTime:"",gameData:{},currentMatch:0,faqiu:[],jieqiu:[],fenshu:[],jushu:[],matchTitle:"",matchBg:"",matchDefaultBg:"https://tournament.oss-cn-beijing.aliyuncs.com/tourstrategy/2024/2/26/ee8fd0371c1778d97b809cd1dfb96753.png",t1Info:{},t2Info:{},team1stName:"",team2ndName:"",team1Unit:"",team2Unit:"",timer:!0,show:!1},selMatchOverview:function(t){var s=t.currentTarget.dataset.index;console.log(s),this.setData({currentMatch:s});var a={tournamentId:this.data.pageParam.tournamentId,matchId:this.data.pageParam.matchId,itemId:this.data.pageParam.itemId,currentSet:s};this.getStaticScoreInfo(a)},getPlayerInfo:function(t){var e=this;a.requestGet(getApp().globalData.url+"tp-base/api/tourmatchled/getMatchInfo",t,(function(t){if(console.log("westson---》获取选手信息",t.data),200==t.data.code){var a=t.data.data,i=a.t1,n=a.t2,r=a.team1stName?a.team1stName[0]:"",c=a.team2ndName?a.team2ndName[0]:"",l=a.team1Unit?"["+a.team1Unit+"]":"",o=a.team2Unit?"["+a.team2Unit+"]":"",p=a.scheduleCourtName,T=a.scheduleStart,d=a.roundTitle,x="Y"==a.haveStatistics,m=a.liveBoardUrl;e.setData({show:x,matchTitle1:p,matchTitle2:T,matchTitle3:d,matchBg:m,t1Info:i,t2Info:n,team1stName:r,team2ndName:c,team1Unit:l,team2Unit:o});var P=a.mainTitle;wx.setNavigationBarTitle({title:P})}else s.showFaileAction(t.data.msg)})),a.requestGet(getApp().globalData.url+"xqwl-integral/api/pad/v2/getPlayerPhotoByMatchId",{id:e.data.pageParam.id},(function(t){if(200==t.data.code){var a=t.data.data.TEAM1ST_PLAYERA_PHOTOURL,i=t.data.data.TEAM2ND_PLAYERA_PHOTOURL,n=t.data.data.TEAM1ST_PLAYERB_PHOTOURL,r=t.data.data.TEAM2ND_PLAYERB_PHOTOURL;e.setData({TEAM1ST_PLAYERA_PHOTOURL:a,TEAM2ND_PLAYERA_PHOTOURL:i,TEAM1ST_PLAYERB_PHOTOURL:n,TEAM2ND_PLAYERB_PHOTOURL:r})}else s.showFaileAction(t.data.msg)}))},getScoreInfo:function(e){var i=this;a.requestGet(getApp().globalData.url+"tp-base/api/tourmatchled/getRealTimeData",e,(function(a){if(console.log("westson---\x3e获取赛事比分信息",a.data),200==a.data.code){if(a.data.data){var e=new Date,n=a.data.data.matchStartTime?a.data.data.matchStartTime.replace(/-/g,"/"):"",r=a.data.data.matchEndTime?a.data.data.matchEndTime.replace(/-/g,"/"):"",c="";n&&(c=s.timediff(n,r||e)),r&&clearTimeout(t),i.setData({gameData:a.data.data,matchTime:c})}}else s.showFaileAction(a.data.msg)}))},getStaticScoreInfo:function(t){var e=this;a.requestGet(getApp().globalData.url+"ywh-statistical/api/matchstatistics/getStatisticsByMatchIdAndSet",t,(function(t){if(200==t.data.code){var a=t.data.data;if(a){var i={},n=parseInt(a.statistics1stAces?a.statistics1stAces:"0"),r=parseInt(a.statistics2ndAces?a.statistics2ndAces:"0"),c=n+r;if(0==c)(i={title:"ACES",lTxt:"0",rTxt:"0"}).lpercent=parseInt(i.lTxt),i.rpercent=parseInt(i.rTxt);else{var l=n/c*100,o=r/c*100;(i={title:"ACES",lTxt:a.statistics1stAces?a.statistics1stAces:"0",rTxt:a.statistics2ndAces?a.statistics2ndAces:"0"}).lpercent=l.toFixed(2),i.rpercent=o.toFixed(2)}var p={},T=parseInt(a.statistics1stDf?a.statistics1stDf:"0"),d=parseInt(a.statistics2ndDf?a.statistics2ndDf:"0"),x=T+d;if(0==x)(p={title:"双误",lTxt:"0",rTxt:"0"}).lpercent=parseInt(p.lTxt),p.rpercent=parseInt(p.rTxt);else{var m=T/x*100,P=d/x*100;(p={title:"双误",lTxt:a.statistics1stDf?a.statistics1stDf:"0",rTxt:a.statistics2ndDf?a.statistics2ndDf:"0"}).lpercent=m.toFixed(2),p.rpercent=P.toFixed(2)}var I={title:"一发成功率",lTxt:a.statistics1stFsPct?a.statistics1stFsPct:"0",rTxt:a.statistics2ndFsPct?a.statistics2ndFsPct:"0"};I.lpercent=parseInt("0"==I.lTxt?0:I.lTxt.split("(")[1].split("%")[0]),I.rpercent=parseInt("0"==I.rTxt?0:I.rTxt.split("(")[1].split("%")[0]);var u={title:"二发成功率",lTxt:a.statistics1stSsPct?a.statistics1stSsPct:"0",rTxt:a.statistics2ndSsPct?a.statistics2ndSsPct:"0"};u.lpercent=parseInt("0"==u.lTxt?0:u.lTxt.split("(")[1].split("%")[0]),u.rpercent=parseInt("0"==u.rTxt?0:u.rTxt.split("(")[1].split("%")[0]);var g={title:"一发得分率",lTxt:a.statistics1stFsWonPct?a.statistics1stFsWonPct:"0",rTxt:a.statistics2ndFsWonPct?a.statistics2ndFsWonPct:"0"};g.lpercent=parseInt("0"==g.lTxt?0:g.lTxt.split("(")[1].split("%")[0]),g.rpercent=parseInt("0"==g.rTxt?0:g.rTxt.split("(")[1].split("%")[0]);var h={title:"二发得分率",lTxt:a.statistics1stSsWonPct?a.statistics1stSsWonPct:"0",rTxt:a.statistics2ndSsWonPct?a.statistics2ndSsWonPct:"0"};h.lpercent=parseInt("0"==h.lTxt?0:h.lTxt.split("(")[1].split("%")[0]),h.rpercent=parseInt("0"==h.rTxt?0:h.rTxt.split("(")[1].split("%")[0]);var f={title:"发球得分率",lTxt:a.statistics1stSrvWonPct?a.statistics1stSrvWonPct:"0",rTxt:a.statistics2ndSrvWonPct?a.statistics2ndSrvWonPct:"0"};f.lpercent=parseInt("0"==f.lTxt?0:f.lTxt.split("(")[1].split("%")[0]),f.rpercent=parseInt("0"==f.rTxt?0:f.rTxt.split("(")[1].split("%")[0]);var W={title:"成功破发率",lTxt:a.statistics1stBrkWonPct?a.statistics1stBrkWonPct:"0",rTxt:a.statistics2ndBrkWonPct?a.statistics2ndBrkWonPct:"0"};W.lpercent=parseInt("0"==W.lTxt?0:W.lTxt.split("(")[1].split("%")[0]),W.rpercent=parseInt("0"==W.rTxt?0:W.rTxt.split("(")[1].split("%")[0]);var v={title:"一发接球得分率",lTxt:a.statistics1stFsretWonPct?a.statistics1stFsretWonPct:"0",rTxt:a.statistics2ndFsretWonPct?a.statistics2ndFsretWonPct:"0"};v.lpercent=parseInt("0"==v.lTxt?0:v.lTxt.split("(")[1].split("%")[0]),v.rpercent=parseInt("0"==v.rTxt?0:v.rTxt.split("(")[1].split("%")[0]);var S={title:"二发接球得分率",lTxt:a.statistics1stSsretWonPct?a.statistics1stSsretWonPct:"0",rTxt:a.statistics2ndSsretWonPct?a.statistics2ndSsretWonPct:"0"};S.lpercent=parseInt("0"==S.lTxt?0:S.lTxt.split("(")[1].split("%")[0]),S.rpercent=parseInt("0"==S.rTxt?0:S.rTxt.split("(")[1].split("%")[0]);var A={title:"挽回破发点",lTxt:a.statistics1stBrkSvPct?a.statistics1stBrkSvPct:"0",rTxt:a.statistics2ndBrkSvPct?a.statistics2ndBrkSvPct:"0"};A.lpercent=parseInt("0"==A.lTxt?0:A.lTxt.split("(")[1].split("%")[0]),A.rpercent=parseInt("0"==A.rTxt?0:A.rTxt.split("(")[1].split("%")[0]);var R={title:"接发球得分率",lTxt:a.statistics1stRetWonPct?a.statistics1stRetWonPct:"0",rTxt:a.statistics2ndRetWonPct?a.statistics2ndRetWonPct:"0"};R.lpercent=parseInt("0"==R.lTxt?0:R.lTxt.split("(")[1].split("%")[0]),R.rpercent=parseInt("0"==R.rTxt?0:R.rTxt.split("(")[1].split("%")[0]);var D={},F=parseInt(a.statistics1stTotWonPct?a.statistics1stTotWonPct:"0"),B=parseInt(a.statistics2ndTotWonPct?a.statistics2ndTotWonPct:"0"),E=F+B;if(0==E)(D={title:"总得分",lTxt:"0",rTxt:"0"}).lpercent=parseInt(D.lTxt),D.rpercent=parseInt(D.rTxt);else{var U=F/E*100,L=B/E*100;(D={title:"总得分",lTxt:a.statistics1stTotWonPct?a.statistics1stTotWonPct:"0",rTxt:a.statistics2ndTotWonPct?a.statistics2ndTotWonPct:"0"}).lpercent=U.toFixed(2),D.rpercent=L.toFixed(2)}var O={title:"一区得分率",lTxt:a.statistics1stCdWonPct?a.statistics1stCdWonPct:"0",rTxt:a.statistics2ndCdWonPct?a.statistics2ndCdWonPct:"0"};O.lpercent=parseInt(O.lTxt),O.rpercent=parseInt(O.rTxt);var M={title:"二区得分率",lTxt:a.statistics1stCaWonPct?a.statistics1stCaWonPct:"0",rTxt:a.statistics2ndCaWonPct?a.statistics2ndCaWonPct:"0"};M.lpercent=parseInt(M.lTxt),M.rpercent=parseInt(M.rTxt);var _={title:"发球局胜率",lTxt:a.statistics1stSrvgamesWonPct?a.statistics1stSrvgamesWonPct:"0",rTxt:a.statistics2ndSrvgamesWonPct?a.statistics2ndSrvgamesWonPct:"0"};_.lpercent=parseInt("0"==_.lTxt?0:_.lTxt.split("(")[1].split("%")[0]),_.rpercent=parseInt("0"==_.rTxt?0:_.rTxt.split("(")[1].split("%")[0]);var w={title:"接球局胜率",lTxt:a.statistics1stRetgamesWonPct?a.statistics1stRetgamesWonPct:"0",rTxt:a.statistics2ndRetgamesWonPct?a.statistics2ndRetgamesWonPct:"0"};w.lpercent=parseInt("0"==w.lTxt?0:w.lTxt.split("(")[1].split("%")[0]),w.rpercent=parseInt("0"==w.rTxt?0:w.rTxt.split("(")[1].split("%")[0]);var N={title:"总局数胜率",lTxt:a.statistics1stTotgamesWonPct?a.statistics1stTotgamesWonPct:"0",rTxt:a.statistics2ndTotgamesWonPct?a.statistics2ndTotgamesWonPct:"0"};N.lpercent=parseInt("0"==N.lTxt?0:N.lTxt.split("(")[1].split("%")[0]),N.rpercent=parseInt("0"==N.rTxt?0:N.rTxt.split("(")[1].split("%")[0]);var q=[i,p,I,u,g,h,f],C=[R],H=[W,A,O,M,D];e.setData({faqiu:q,jieqiu:C,fenshu:H})}}else s.showFaileAction(t.data.msg)}))},atRegularTime:function(){var s={tournamentId:this.data.pageParam.tournamentId,matchInfoId:this.data.pageParam.id},a={tournamentId:this.data.pageParam.tournamentId,matchId:this.data.pageParam.matchId,itemId:this.data.pageParam.itemId,currentSet:this.data.currentMatch};this.getScoreInfo(s),this.getStaticScoreInfo(a);var e=this;t=setTimeout((function(){e.atRegularTime()}),5e3),console.log("setImeout",t)},onLoad:function(t){console.log("===========>",t),this.setData({pageParam:t});var s={tournamentId:this.data.pageParam.tournamentId,matchInfoId:this.data.pageParam.id};this.getPlayerInfo(s),this.atRegularTime()},onReady:function(){},onShow:function(){},onHide:function(){console.log("onHide clearImeout",t),clearTimeout(t)},onUnload:function(){console.log("onUnload clearImeout",t),clearTimeout(t)},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/liveScoreBoard/liveScoreBoard.js'});require("MyMatch/pages/liveScoreBoard/liveScoreBoard.js");$gwx6_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_11 || [];
function gz$gwx6_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'certificateList']])
Z([3,'index'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'certificateList']],[[2,'!='],[[6],[[7],[3,'certificateList']],[3,'length']],[1,0]]],[[7],[3,'isLoading']]])
Z([[6],[[7],[3,'item']],[3,'address']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'==='],[[6],[[7],[3,'certificateList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_11=true;
var x=['./MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_11_1()
var f3E=_v()
_(r,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var l9E=_v()
_(c7E,l9E)
if(_oz(z,2,o6E,h5E,gg)){l9E.wxVkey=1
var a0E=_v()
_(l9E,a0E)
if(_oz(z,3,o6E,h5E,gg)){a0E.wxVkey=1
}
a0E.wxXCkey=1
}
l9E.wxXCkey=1
return c7E
}
f3E.wxXCkey=2
_2z(z,0,c4E,e,s,gg,f3E,'item','index','index')
var o2E=_v()
_(r,o2E)
if(_oz(z,4,e,s,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'] = [$gwx6_XC_11, './MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'];else __wxAppCode__['MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml'] = $gwx6_XC_11( './MyMatch/pages/memberCertificateManager/memberCertificateManager.wxml' );
	;__wxRoute = "MyMatch/pages/memberCertificateManager/memberCertificateManager";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/memberCertificateManager/memberCertificateManager.js";define("MyMatch/pages/memberCertificateManager/memberCertificateManager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=getApp(),e=require("../../../utils/util");Page({data:{certificateList:[],curTabId:0,page:{current:1,size:5,descs:"create_time",total:0}},switch:function(t){this.setData({curTabId:t.target.dataset.curtabid,certificateList:[],page:{current:1,size:5,descs:"create_time"}}),this.memberCertificateManagerList({type:this.data.curTabId})},onLoad:function(t){console.log(t),""!=t.type&&this.setData({curTabId:t.type}),console.log(this.data.curTabId),null==this.data.curTabId&&this.setData({curTabId:0}),this.memberCertificateManagerList({type:this.data.curTabId})},memberCertificateManagerList:function(r){var i=this,s=this;r.current=this.data.page.current,r.size=this.data.page.size,r.descs=this.data.page.descs,e.requestGet(a.globalData.url+"xqwl-integral/api/memberCertificateManager/list",r,(function(a){""==a.data.data.records||null==a.data.data.records||"[]"==JSON.stringify(a.data.data.records)||"{}"==JSON.stringify(a.data.data.records)?s.setData({noData:"暂无数据"}):s.setData({certificateList:[].concat(t(i.data.certificateList),t(a.data.data.records)),page:{total:a.data.data.total,current:a.data.data.current}})}))},onShow:function(){},onReachBottom:function(){var t=this.data.page.current;this.data.certificateList.length<this.data.page.total&&(this.setData({page:{current:t+1,size:5,descs:"create_time"}}),this.memberCertificateManagerList({type:this.data.curTabId}))},onShareAppMessage:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManager/memberCertificateManager",query:this.data.curTabId}},onShareTimeline:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManager/memberCertificateManager",query:this.data.curTabId}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/memberCertificateManager/memberCertificateManager.js'});require("MyMatch/pages/memberCertificateManager/memberCertificateManager.js");$gwx6_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
function gz$gwx6_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_12=true;
var x=['./MyMatch/pages/MyData/MyData.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/MyData/MyData.wxml'] = [$gwx6_XC_12, './MyMatch/pages/MyData/MyData.wxml'];else __wxAppCode__['MyMatch/pages/MyData/MyData.wxml'] = $gwx6_XC_12( './MyMatch/pages/MyData/MyData.wxml' );
	;__wxRoute = "MyMatch/pages/MyData/MyData";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/MyData/MyData.js";define("MyMatch/pages/MyData/MyData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/objectSpread2"),t=getApp(),d=require("../../../utils/util");Page({data:{startData:"",endData:"",openId:"",Datas:"",player:"",Member:"",clubId:""},bindPickerStartData:function(a){this.setData({startData:a.detail.value}),this.getMydata(this.data.Member.playerId,this.data.startData,this.data.endData)},bindPickerEndData:function(a){this.setData({endData:a.detail.value}),this.getMydata(this.data.Member.playerId,this.data.startData,this.data.endData)},bindMember:function(a){console.log(a.detail.value),this.setData({Member:this.data.player[a.detail.value]}),this.getMydata(this.data.Member.playerId,this.data.startData,this.data.endData)},getMydata:function(e,n,i){var s=this,r=this;n&&(n={kaishi:n}),i&&(i={jieshu:i}),e&&(e={playerId:e}),d.posts(t.globalData.url+"xqwl-club/api/info/mydata",a(a(a({openId:r.data.openId,clubId:r.data.clubId},n),i),e),(function(a){var t={danda:a.data.data.danda,dandaSL:a.data.data.dandaSL,dandaWin:a.data.data.dandaWin,myIn:a.data.data.myIn,shuangda:a.data.data.shuangda,shuangdaSL:a.data.data.shuangdaSL,shuangdaWin:a.data.data.shuangdaWin,zongchangci:a.data.data.zongchangci};r.setData({Datas:a.data.data.list[0],player:a.data.data.list1,playerData:t,Member:""==s.data.Member?a.data.data.list1[0]:s.data.Member})}))},onLoad:function(a){var t=wx.getStorageSync("openId");this.setData({openId:t,clubId:a.clubId}),function(a){var t=new Date,d=t.getFullYear(),e=t.getMonth()+1,n=t.getDate(),i=d+"-"+(e=e<10?"0"+e.toString():e)+"-"+n;t.setMonth(t.getMonth()-1);d=t.getFullYear(),e=t.getMonth()+1,n=t.getDate();var s=d+"-"+(e=e<10?"0"+e.toString():e)+"-"+n;a.setData({startData:s,endData:i})}(this),this.getMydata(1,this.data.startData,this.data.endData)},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/MyData/MyData.js'});require("MyMatch/pages/MyData/MyData.js");$gwx6_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
function gz$gwx6_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switch'])
Z(z[0])
Z([[7],[3,'address']])
Z([[7],[3,'showAuthSettinSetting']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_13=true;
var x=['./MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_13_1()
var bCF=_n('view')
var xEF=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,2,e,s,gg)){oFF.wxVkey=1
}
oFF.wxXCkey=1
_(bCF,xEF)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,3,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'] = [$gwx6_XC_13, './MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'];else __wxAppCode__['MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml'] = $gwx6_XC_13( './MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.wxml' );
	;__wxRoute = "MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js";define("MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{address:"",certificate:{},showAuthSettinSetting:!1},onLoad:function(t){this.memberCertificateManagerDetail(t)},switch:function(t){this.data.address==this.data.certificate.address?""!==this.data.certificate.backUrl&&this.setData({address:this.data.certificate.backUrl}):this.setData({address:this.data.certificate.address})},memberCertificateManagerDetail:function(a){var i=this;e.requestGet(t.globalData.url+"xqwl-integral/api/memberCertificateManager/detail",a,(function(t){i.setData({certificate:t.data.data,address:t.data.data.address})}))},onShow:function(t){},onShareAppMessage:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail?id="+this.data.certificate.id}},onShareTimeline:function(){return{title:"鏖賽贏网球记",path:"/MyMatch/pages/memberCertificateManager/memberCertificateManager",query:this.data.curTabId}},tap:function(){var t=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({showAuthSettinSetting:!1}),wx.downloadFile({url:t.data.address,success:function(t){console.info(t),wx.saveImageToPhotosAlbum({filePath:t.tempFilePath,success:function(t){console.info(t),wx.showToast({title:"下载成功",icon:"success",duration:2e3})},fail:function(t){wx.showToast({title:"下载失败",icon:"error",duration:2e3})}})}})},fail:function(){wx.showToast({title:"请您到屏幕下方点击 设置 按钮，设置可以存储到相册的权限",icon:"none",duration:5e3}),t.setData({showAuthSettinSetting:!0})}})},previewSqs:function(t){wx.previewImage({current:this.data.address,urls:[this.data.address]})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js'});require("MyMatch/pages/memberCertificateManagerDetail/memberCertificateManagerDetail.js");$gwx6_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
function gz$gwx6_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'trIdx'])
Z([3,'trData'])
Z([[6],[[7],[3,'lstSwissTitle']],[1,0]])
Z([3,'key2'])
Z([3,'tdIdx'])
Z([3,'tdData'])
Z([[7],[3,'swissColumn']])
Z([3,'key3'])
Z([3,'setPlayer'])
Z([3,'txt_box'])
Z([3,'0'])
Z([[7],[3,'tdIdx']])
Z([[7],[3,'trIdx']])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'lstSwissTitle']],[[7],[3,'tdIdx']]],[[7],[3,'trIdx']]],[1,0]],[3,'sex']],[1,'M']])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'lstSwissTitle']],[[7],[3,'tdIdx']]],[[7],[3,'trIdx']]],[1,0]],[3,'sex']],[1,'F']])
Z(z[9])
Z(z[10])
Z([3,'1'])
Z(z[12])
Z(z[13])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'lstSwissTitle']],[[7],[3,'tdIdx']]],[[7],[3,'trIdx']]],[1,1]],[3,'sex']],[1,'M']])
Z([[2,'==='],[[6],[[6],[[6],[[6],[[7],[3,'lstSwissTitle']],[[7],[3,'tdIdx']]],[[7],[3,'trIdx']]],[1,1]],[3,'sex']],[1,'F']])
Z([3,'idx'])
Z([3,'playerItem'])
Z([[7],[3,'lstPlayer']])
Z([3,'key'])
Z([[6],[[7],[3,'playerItem']],[3,'swissShow']])
Z([3,'selectPlayer'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'idx']],[[6],[[7],[3,'curTeamObj']],[3,'playerIndex']]],[1,'ac'],[1,'']]])
Z([[6],[[7],[3,'playerItem']],[3,'name']])
Z([[6],[[7],[3,'playerItem']],[3,'id']])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'playerItem']],[3,'sex']])
Z([[2,'==='],[[6],[[7],[3,'playerItem']],[3,'sex']],[1,'M']])
Z([[2,'==='],[[6],[[7],[3,'playerItem']],[3,'sex']],[1,'F']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_14=true;
var x=['./MyMatch/pages/pair/pair.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_14_1()
var cHF=_n('view')
_rz(z,cHF,'class',0,e,s,gg)
var hIF=_v()
_(cHF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_v()
_(lMF,tOF)
var ePF=function(oRF,bQF,xSF,gg){
var fUF=_mz(z,'view',['bindtap',9,'class',1,'data-player-sn',2,'data-swiss-column',3,'data-swiss-index',4],[],oRF,bQF,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,14,oRF,bQF,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,15,oRF,bQF,gg)){hWF.wxVkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
_(xSF,fUF)
var oXF=_mz(z,'view',['bindtap',16,'class',1,'data-player-sn',2,'data-swiss-column',3,'data-swiss-index',4],[],oRF,bQF,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,21,oRF,bQF,gg)){cYF.wxVkey=1
}
var oZF=_v()
_(oXF,oZF)
if(_oz(z,22,oRF,bQF,gg)){oZF.wxVkey=1
}
cYF.wxXCkey=1
oZF.wxXCkey=1
_(xSF,oXF)
return xSF
}
tOF.wxXCkey=2
_2z(z,7,ePF,oLF,cKF,gg,tOF,'tdData','tdIdx','key3')
return lMF
}
hIF.wxXCkey=2
_2z(z,3,oJF,e,s,gg,hIF,'trData','trIdx','key2')
var l1F=_v()
_(cHF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_v()
_(b5F,x7F)
if(_oz(z,27,e4F,t3F,gg)){x7F.wxVkey=1
var o8F=_mz(z,'view',['catchtap',28,'class',1,'data-name',2,'data-player-id',3,'data-player-index',4,'data-sex',5],[],e4F,t3F,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,34,e4F,t3F,gg)){f9F.wxVkey=1
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,35,e4F,t3F,gg)){c0F.wxVkey=1
}
f9F.wxXCkey=1
c0F.wxXCkey=1
_(x7F,o8F)
}
x7F.wxXCkey=1
return b5F
}
l1F.wxXCkey=2
_2z(z,25,a2F,e,s,gg,l1F,'playerItem','idx','key')
_(r,cHF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/pair/pair.wxml'] = [$gwx6_XC_14, './MyMatch/pages/pair/pair.wxml'];else __wxAppCode__['MyMatch/pages/pair/pair.wxml'] = $gwx6_XC_14( './MyMatch/pages/pair/pair.wxml' );
	;__wxRoute = "MyMatch/pages/pair/pair";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/pair/pair.js";define("MyMatch/pages/pair/pair.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util"),a=function(e){if(null==e||0==e.length)return null;for(var t=e.length-1;t>0;t--){var a=Math.floor(Math.random()*(t+1)),l=[e[a],e[t]];e[t]=l[0],e[a]=l[1]}return e};Page({data:{itemModes:[],itemId:"",currentItemMode:"",mapGroupTeam:{},lstPlayer:[],swissColumn:[],lstSwissTitle:[],lstMale:[],lstFemale:[],lstNoSex:[],groupTeamCount:[]},onLoad:function(e){e.title;var t=wx.getStorageSync("openId"),a=e.tournamentId,l=e.itemId,s=e.itemInfo,n=e.setsType,o=e.itemType;e.itemInfo&&(s=JSON.parse(e.itemInfo),this.setData({itemInfo:s,tournamentId:a,itemId:l,openId:t,setsType:n,itemType:o}),this.initPair())},itemModeTap:function(e){var t=e.currentTarget.dataset.itemmode;this.data.currentItemMode!=t&&this.setData({currentItemMode:t,toView:"inToView0"})},initPair:function(){var a=this,l=this.data.mapGroupTeam,s={itemId:a.data.itemId,tournamentId:this.data.tournamentId};t.post(e.globalData.url+"xqwl-competition/api/itemInfo/getTeamInfoList",s,(function(e){for(var t=e.data.data.infos,s=[],n=a.data.lstMale,o=a.data.lstFemale,r=a.data.lstNoSex,i=0;i<t.length;i++){var u=t[i].players;if(u&&u.length>0)for(var h=0;h<u.length;h++)u[h].swissShow=!0,"M"==u[h].sex||"男"==u[h].sex?n.push(u[h]):"F"==u[h].sex||"女"==u[h].sex?o.push(u[h]):r.push(u[h]),s.push(u[h])}for(var c=Math.ceil(s.length/2),d=new Array(c),m=Math.ceil(c/2),g=new Array(m),f=0;f<g.length;f++)g[f]=new Array(2);for(var w=0;w<d.length;w++){var p=new Object;p.teamNo=w+1+"",p.playerA=null,p.playerB=null,d[w]=p,console.log("arrayTeam[i] = ",d[w]),console.log("i%2 = ",w%2),console.log("Math.floor(i/2) = ",Math.floor(w/2)),console.log("arrayTeamGroup = ",g),g[Math.floor(w/2)][w%2]=d[w]}var y=[],v=[];if(c<=16){y.push(1),y.push(2);for(var T=1;T<=2;T++){for(var I=[],S=1;S<=Math.ceil(c/2);S++){var x=new Array(2);I.push(x)}v.push(I)}}else for(T=1;T<=Math.ceil(c/8);T++){y.push(T);for(I=[],S=1;S<=8;S++)I.push(null);v.push(I)}console.log(y),console.log(v),console.log(s),a.setData({teams:t,lstPlayer:s,arrayTeam:d,arrayTeamGroup:g,swissColumn:y,lstSwissTitle:v,lstMale:n,lstFemale:o,lstNoSex:r,mapGroupTeam:l})}))},selectPlayer:function(e){console.log(e);var t=this.data.curTeamObj,a=e.currentTarget.dataset.playerIndex,l=e.currentTarget.dataset.playerId,s=e.currentTarget.dataset.name,n=e.currentTarget.dataset.sex;if(t)t.playerIndex==a?t=null:(t.playerIndex=a,t.id=l,t.name=s,t.sex=n);else{var o=new Object;o.playerIndex=a,o.id=l,o.name=s,o.sex=n,t=o}this.setData({curTeamObj:t})},setPlayer:function(e){console.log("设置队伍",e);var t=this.data.lstPlayer,a=this.data.curTeamObj;console.log("curTeamObj = ",a);var l=this.data.lstSwissTitle,s=e.currentTarget.dataset.swissColumn,n=e.currentTarget.dataset.swissIndex,o=e.currentTarget.dataset.playerSn;console.log("swissColumn = ",s),console.log("swissIndex = ",n),l[s][n][o]&&(console.log("lstSwissTitle=",l),t[l[s][n][o].playerIndex].swissShow=!0,t[l[s][n][o].playerIndex].eliminationPosition=null),l[s][n][o]=a,a&&(t[a.playerIndex].swissShow=!1,t[a.playerIndex].eliminationPosition=l[0].length*s+n+1),this.setData({curTeamObj:null,lstSwissTitle:l,lstPlayer:t})},clearPair:function(e){for(var t=this.data.lstSwissTitle,a=0;a<t.length;a++)for(var l=0;l<t[a].length;l++)t[a][l][0]=null,t[a][l][1]=null;var s=this.data.lstPlayer;for(a=0;a<s.length;a++)s[a].swissShow=!0,s[a].eliminationPosition=null;this.setData({lstSwissTitle:t,lstPlayer:s})},savePair:function(a){var l=this;wx.showModal({title:"确认保存配对",content:"保存当前配对将生成新的双打队伍，请确认是否继续？",success:function(a){if(a.confirm){for(var s=[],n=l.data.lstSwissTitle,o=0;o<n.length;o++)for(var r=0;r<n[o].length&&(null!=n[o][r][0]&&null!=n[o][r][1]);r++){var i=n[o][r][0].name+"+"+n[o][r][1].name,u=new Object;u.name=i,u.players=n[o][r],s.push(u)}t.post(e.globalData.url+"ywh-admin/api/team/savePairedTeam",{tournamentId:l.data.tournamentId,itemId:l.data.itemId,entity:s},(function(e){200===e.data.code&&wx.showModal({content:"保存配对成功",showCancel:!1,success:function(e){e.confirm&&wx.navigateBack({delta:1})}})}))}else a.cancel}})},autoPair:function(e){var t=this;wx.showModal({title:"确认自动配对",content:"自动配对将打乱现有配对，请确认是否继续？",success:function(e){if(e.confirm){var l=a(t.data.lstMale),s=a(t.data.lstFemale),n=a(t.data.lstNoSex),o=t.data.lstSwissTitle,r=t.data.lstPlayer;console.log(l);var i=0;l&&s&&(i=l.length>s.length?s.length:l.length);var u=0,h=0;if(l&&s)for(var c=0;c<i;c++)l[c].swissShow=!1,o[u][h][0]=l[c],s[c].swissShow=!1,o[u][h][1]=s[c],++h>=o[u].length&&(h=0,u++);var d=null;if(l&&l.length>i?d=l:s&&s.length>i&&(d=s),null==d&&null!=n&&n.length>0)for(var m=0;m<n.length;m++)n[m].swissShow=!1,o[u][h][0]=n[m],m+1<n.length&&(n[++m].swissShow=!1,o[u][h][1]=n[m],++h>=o[u].length&&(h=0,u++));else if(null!=d){for(var g=[],f=i;f<d.length;f++)g.push(d[f]);null!=n&&n.length>0&&(g=g.concat(n)),g=a(g),console.log("mergedArray = ",g);for(var w=0;w<g.length;w++)console.log("i = ",w),g[w].swissShow=!1,o[u][h][0]=g[w],w+1<g.length&&(g[++w].swissShow=!1,o[u][h][1]=g[w],++h>=o[u].length&&(h=0,u++))}t.setData({lstSwissTitle:o,lstPlayer:r})}else e.cancel}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/pair/pair.js'});require("MyMatch/pages/pair/pair.js");$gwx6_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
function gz$gwx6_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_15=true;
var x=['./MyMatch/pages/pointmatch/pointmatch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/pointmatch/pointmatch.wxml'] = [$gwx6_XC_15, './MyMatch/pages/pointmatch/pointmatch.wxml'];else __wxAppCode__['MyMatch/pages/pointmatch/pointmatch.wxml'] = $gwx6_XC_15( './MyMatch/pages/pointmatch/pointmatch.wxml' );
	;__wxRoute = "MyMatch/pages/pointmatch/pointmatch";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/pointmatch/pointmatch.js";define("MyMatch/pages/pointmatch/pointmatch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),n=require("../../../utils/util"),e=function(e,o,a){console.log("执行itemChangLoad"),n.requestGet(t.globalData.url+"xqwl-competition/api/tourpartnerpoint/tourPartnerPoint/list",{vendorId:o,pointYear:e.data.year,pointItem:a},(function(t){e.setData({pointData:t.data.data?t.data.data:[]})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)};Page({data:{itemInfos:[],itemModes:[],groupMatches:[],teams:[],tournamentId:"",year:"",toView:"inToView1"},onLoad:function(t){var n=this,e=decodeURIComponent(t.pointItems),o=decodeURIComponent(t.pointColumns);wx.getSystemInfo({success:function(t){n.setData({windowHeight:t.windowHeight})}});var a=n.data.windowHeight-110,i=e?e.split(","):[],r=(o=o?o.split(","):[],Date.parse(new Date)),s=new Date(r).getFullYear();n.setData({options:t,partnerId:t.partnerId,pointItems:i,pointColumns:o,currentPointItem:i&&i.length>0?i[0]:"",year:s,tbodyHeight:a.toFixed(0)})},bindTime:function(t){this.setData({year:t.detail.value}),e(this,this.data.partnerId,this.data.currentPointItem)},itemTap:function(t){var n=t.currentTarget.dataset.itemName;this.data.currentPointItem!=n&&(this.setData({currentPointItem:n}),e(this,this.data.partnerId,this.data.currentPointItem))},scrollToViewFn:function(t){this.setData({toView:t})},bindtouchmove:function(t){console.log(t)},onReady:function(){},onShow:function(){e(this,this.data.partnerId,this.data.currentPointItem)},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"积分排名",path:"/MyMatch/pages/pointmatch/pointmatch?partnerId="+this.data.partnerId+"&pointItems="+this.data.options.pointItems+"&pointColumns="+this.data.options.pointColumns}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/pointmatch/pointmatch.js'});require("MyMatch/pages/pointmatch/pointmatch.js");$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'display:block;font-size:20rpx;margin-top:-20rpx;'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./MyMatch/pages/refund/refund.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var cCG=_v()
_(r,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_n('view')
_rz(z,bIG,'style',1,aFG,lEG,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,2,aFG,lEG,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(bIG,xKG)
if(_oz(z,3,aFG,lEG,gg)){xKG.wxVkey=1
}
var oLG=_v()
_(bIG,oLG)
if(_oz(z,4,aFG,lEG,gg)){oLG.wxVkey=1
}
oJG.wxXCkey=1
xKG.wxXCkey=1
oLG.wxXCkey=1
_(tGG,bIG)
return tGG
}
cCG.wxXCkey=2
_2z(z,0,oDG,e,s,gg,cCG,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/refund/refund.wxml'] = [$gwx6_XC_16, './MyMatch/pages/refund/refund.wxml'];else __wxAppCode__['MyMatch/pages/refund/refund.wxml'] = $gwx6_XC_16( './MyMatch/pages/refund/refund.wxml' );
	;__wxRoute = "MyMatch/pages/refund/refund";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/refund/refund.js";define("MyMatch/pages/refund/refund.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{list:[],current:1,navArr:["全部","待审核","已通过","已拒绝"],type:"待审核"},onLoad:function(t){var a=t.tournamentId;this.setData({tournamentId:a})},scroll:function(t){this.setData({scrollTop:t.detail.scrollTop})},bindchange:function(t){var a=t.detail.current;this.setData({navState:a})},navSwitch:function(t){this.setData({type:t.currentTarget.dataset.type}),this.getList()},onReady:function(){this.getList()},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData?(this.data.time,this.getList()):this.setData({hasMoreData:this.data.hasMoreData})},getList:function(){var e=this;e.setData({current:1,list:[]});var n={current:e.data.current,tournamentId:e.data.tournamentId,status:"全部"==e.data.type?"":"待审核"==e.data.type?"1":"已通过"==e.data.type?"2":"3"};a.requestGet(t.globalData.url+"xqwl-competition/api/refundrecord/list",n,(function(t){!function(t,a,e){var n=t.data.list,r=1,s=!0;1==t.data.current&&(n=[]);var i=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(s=!1,r=e.data.data.current):e.data.data.current<e.data.data.pages&&(s=!0,r=e.data.data.current+1)),n=n.concat(i),t.data.hasMoreData=s,t.setData({current:r,list:n})}(e,t.data.data.records,t)}))},allow:function(e){var n=this,r=e.currentTarget.dataset.id,s=e.currentTarget.dataset.isClear,i=e.currentTarget.dataset.totalFee/100,o="Y"==s?"报名费":"保证金";wx.showModal({title:"退"+o,content:i+"",editable:!0,placeholderText:"请输入退"+o+"金额：",success:function(e){if(e.confirm){var o=isNaN(Number(e.content))?0:Number(e.content);if(0==o||o>i)wx.showModal({title:"输入金额错误",content:"请输入大于0，小于等于"+i+"的金额。",showCancel:!1,success:function(t){t.confirm}});else{var c={id:r,money:100*o+"",isClear:"Y"==s};a.requestGet(t.globalData.url+"xqwl-competition/api/refundrecord/agreeRefund",c,(function(t){t.data.success?wx.showModal({title:"提示",content:"退款已提交，请稍后查询结果。",showCancel:!1,success:function(t){t.confirm&&n.getList()}}):wx.showModal({title:"提示",content:t.data.msg,showCancel:!1,success:function(t){}})}))}}}})},refuse:function(e){var n=this,r=e.currentTarget.dataset.id;wx.showModal({title:"确认拒绝退款申请",editable:!0,placeholderText:"请输入拒绝原因",success:function(e){if(e.confirm){var s=e.content,i={id:r,rejectMsg:s};a.requestGet(t.globalData.url+"xqwl-competition/api/refundrecord/refusedRefundr",i,(function(t){t.success&&n.getList()}))}}})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/refund/refund.js'});require("MyMatch/pages/refund/refund.js");$gwx6_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_17 || [];
function gz$gwx6_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_17=true;
var x=['./MyMatch/pages/score/score.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/score/score.wxml'] = [$gwx6_XC_17, './MyMatch/pages/score/score.wxml'];else __wxAppCode__['MyMatch/pages/score/score.wxml'] = $gwx6_XC_17( './MyMatch/pages/score/score.wxml' );
	;__wxRoute = "MyMatch/pages/score/score";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/score/score.js";define("MyMatch/pages/score/score.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onResize:function(n){n.size.windowWidth,n.size.windowHeight},onLoad:function(){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/score/score.js'});require("MyMatch/pages/score/score.js");$gwx6_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_18 || [];
function gz$gwx6_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'score_box'])
Z([3,'floor'])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,'1']])
Z([[2,'=='],[[6],[[7],[3,'matchInfo']],[3,'winner']],[1,'2']])
Z([1,false])
Z([3,'clubs-top'])
Z([[2,'=='],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']],[1,1]])
Z([[6],[[7],[3,'statisticsSelfData']],[3,'firstServe']])
Z([[2,'=='],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']],[1,2]])
Z(z[8])
Z([3,'catch-bottom'])
Z([3,'display:flex;background-color:#00bcd4;height:100rpx;'])
Z([3,'width:300rpx;text-align:center;'])
Z([[2,'=='],[[7],[3,'statisticsSelf']],[1,1]])
Z([[2,'=='],[[7],[3,'statisticsSelf']],[1,2]])
Z(z[8])
Z([3,'display:flex;'])
Z([3,'width:350rpx;background-color:greenyellow;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;'])
Z([[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]])
Z(z[19])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'statisticsSelfData']],[3,'firstServe']]],[[2,'!'],[[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]]]])
Z([3,'width:350rpx;background-color:orange;display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'statisticsSelfData']],[3,'firstServe']]],[[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]]])
Z([[2,'!'],[[2,'=='],[[7],[3,'statisticsSelf']],[[6],[[7],[3,'statisticsSelfData']],[3,'serveSide']]]])
Z(z[24])
Z([3,'position:absolute;bottom:0rpx;display:flex;height:100rpx;z-index:999;'])
Z(z[5])
Z([[2,'!'],[[7],[3,'uploadStatus']]])
Z([[7],[3,'showRollback']])
Z(z[2])
Z([a,[3,'height:'],[[2,'?:'],[[7],[3,'expand']],[[2,'-'],[[7],[3,'windowHeight']],[1,100]],[[2,'-'],[[7],[3,'windowHeight']],[1,390]]],[3,'px;position:absolute;top:'],[[2,'?:'],[[7],[3,'expand']],[1,200],[1,760]],[3,'rpx;background-color:#ffffff;']])
Z([[2,'==='],[[7],[3,'type']],[1,'统计']])
Z([[2,'==='],[[7],[3,'type']],[1,'记录']])
Z([3,'trIdx'])
Z([3,'item'])
Z([[7],[3,'scoreLog']])
Z([3,'key3'])
Z([a,[3,'td '],[[2,'?:'],[[2,'=='],[[2,'%'],[[7],[3,'trIdx']],[1,2]],[1,0]],[1,'td1'],[1,'td2']],[3,' ']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'resultServeSide']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'resultServeSide']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_18=true;
var x=['./MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_18_1()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var oPG=_n('view')
_rz(z,oPG,'class',1,e,s,gg)
var oRG=_n('view')
_rz(z,oRG,'class',2,e,s,gg)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,3,e,s,gg)){lSG.wxVkey=1
}
var aTG=_v()
_(oRG,aTG)
if(_oz(z,4,e,s,gg)){aTG.wxVkey=1
}
lSG.wxXCkey=1
aTG.wxXCkey=1
_(oPG,oRG)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,5,e,s,gg)){cQG.wxVkey=1
}
cQG.wxXCkey=1
_(hOG,oPG)
var tUG=_n('view')
_rz(z,tUG,'class',6,e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,7,e,s,gg)){eVG.wxVkey=1
var oXG=_v()
_(eVG,oXG)
if(_oz(z,8,e,s,gg)){oXG.wxVkey=1
}
oXG.wxXCkey=1
}
var bWG=_v()
_(tUG,bWG)
if(_oz(z,9,e,s,gg)){bWG.wxVkey=1
var xYG=_v()
_(bWG,xYG)
if(_oz(z,10,e,s,gg)){xYG.wxVkey=1
}
xYG.wxXCkey=1
}
eVG.wxXCkey=1
bWG.wxXCkey=1
_(hOG,tUG)
var oZG=_n('view')
_rz(z,oZG,'class',11,e,s,gg)
var f1G=_n('view')
_rz(z,f1G,'style',12,e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'style',13,e,s,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,14,e,s,gg)){o4G.wxVkey=1
}
var c5G=_v()
_(h3G,c5G)
if(_oz(z,15,e,s,gg)){c5G.wxVkey=1
}
o4G.wxXCkey=1
c5G.wxXCkey=1
_(f1G,h3G)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,16,e,s,gg)){c2G.wxVkey=1
}
c2G.wxXCkey=1
_(oZG,f1G)
var o6G=_n('view')
_rz(z,o6G,'style',17,e,s,gg)
var l7G=_n('view')
_rz(z,l7G,'style',18,e,s,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,19,e,s,gg)){a8G.wxVkey=1
}
var t9G=_v()
_(l7G,t9G)
if(_oz(z,20,e,s,gg)){t9G.wxVkey=1
}
var e0G=_v()
_(l7G,e0G)
if(_oz(z,21,e,s,gg)){e0G.wxVkey=1
}
a8G.wxXCkey=1
t9G.wxXCkey=1
e0G.wxXCkey=1
_(o6G,l7G)
var bAH=_n('view')
_rz(z,bAH,'style',22,e,s,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,23,e,s,gg)){oBH.wxVkey=1
}
var xCH=_v()
_(bAH,xCH)
if(_oz(z,24,e,s,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(bAH,oDH)
if(_oz(z,25,e,s,gg)){oDH.wxVkey=1
}
oBH.wxXCkey=1
xCH.wxXCkey=1
oDH.wxXCkey=1
_(o6G,bAH)
_(oZG,o6G)
var fEH=_n('view')
_rz(z,fEH,'style',26,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,27,e,s,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,28,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,29,e,s,gg)){oHH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
_(oZG,fEH)
_(hOG,oZG)
var cIH=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,32,e,s,gg)){oJH.wxVkey=1
}
var lKH=_v()
_(cIH,lKH)
if(_oz(z,33,e,s,gg)){lKH.wxVkey=1
var aLH=_v()
_(lKH,aLH)
var tMH=function(bOH,eNH,oPH,gg){
var oRH=_n('view')
_rz(z,oRH,'class',38,bOH,eNH,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,39,bOH,eNH,gg)){fSH.wxVkey=1
}
var cTH=_v()
_(oRH,cTH)
if(_oz(z,40,bOH,eNH,gg)){cTH.wxVkey=1
}
fSH.wxXCkey=1
cTH.wxXCkey=1
_(oPH,oRH)
return oPH
}
aLH.wxXCkey=2
_2z(z,36,tMH,e,s,gg,aLH,'item','trIdx','key3')
}
oJH.wxXCkey=1
lKH.wxXCkey=1
_(hOG,cIH)
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'] = [$gwx6_XC_18, './MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'];else __wxAppCode__['MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml'] = $gwx6_XC_18( './MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.wxml' );
	;__wxRoute = "MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js";define("MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util"),a=function(t){return t||0},s=function(t){var e=t.data.statisticsSelfLog;wx.setStorageSync("statisticsSelfLog_"+t.data.id,e)},i=function(t,e,a){var s=e.currentSet;s==e.matchSets.length?e.winMatchFlag=!0:(e.currentSet=s+1,e.winSetFlag=!0)},n=function(t,e,a){console.log("winGame"),console.log(e);var s=e.matchSets[e.currentSet-1];console.log("statisticsSelfData.currentSet = "+e.currentSet);var n=1==a?s.setPoint1:s.setPoint2;n=Number(n||0)+1,1==a?s.setPoint1=n:s.setPoint2=n;var r=1==a?s.setPoint2:s.setPoint1;e.tiebreakFlag?(s.robScore1=1==a?n:r,s.robScore2=2==a?n:r,i(0,e),e.serveSide=1==e.tiebreakSide?2:1):(n==Number(t.data.gameCount)?r==n?(console.log("进入抢七局"),e.tiebreakFlag=!0,e.tiebreakSide=1==e.serveSide?2:1):r<Number(t.data.gameCount)-1&&i(0,e):n==Number(t.data.gameCount)&&i(0,e),e.serveSide=1==e.serveSide?2:1),e.winGameFlag=!0},r=function(t,e,a){var s=1==a?e.score1:e.score2,i=1==a?e.score2:e.score1;if(e.firstServe=!0,e.tiebreakFlag){var r=t.data.tiebreakGameCount;s=Number(s)+1,console.log("(Number(winScore) + Number(lostScore)) = "+(Number(s)+Number(i))),(Number(s)+Number(i))%2==1&&(console.log("(Number(winScore) + Number(lostScore))%2 ="+(Number(s)+Number(i))%2),e.serveSide=1==e.serveSide?2:1),"Y"==t.data.advantageFlag?s>=r&&s-i>1&&n(t,e,a):s==r&&n(t,e,a)}else"0"==s?s="15":"15"==s?s="30":"30"==s?s="40":"40"==s?"Y"==t.data.advantageFlag?"40"==i?s="AD":"AD"==i?(console.log("lostScore == AD"),i="40"):n(t,e,a):n(t,e,a):"AD"==s&&n(t,e,a);e.winGameFlag&&(s="0",i="0"),e.winSetFlag&&(e.tiebreakFlag=!1),1==a?(e.score1=s,e.score2=i):(console.log(""),e.score2=s,e.score1=i),console.log(e)},c=function(s){e.requestGet(t.globalData.url+"xqwl-integral/api/matchstatistics/getStatisticsByMatchIdAndSet",{tournamentId:s.data.tournamentId,itemId:s.data.itemId,matchId:s.data.matchId,currentSet:s.data.currentSet},(function(t){var e=t.data.data;e.statistics1stAces=a(e.statistics1stAces),e.statistics1stDf=a(e.statistics1stDf),e.statistics1stFsPct=a(e.statistics1stFsPct),e.statistics1stSsPct=a(e.statistics1stSsPct),e.statistics1stFsWonPct=a(e.statistics1stFsWonPct),e.statistics1stSsWonPct=a(e.statistics1stSsWonPct),e.statistics1stBrkWonPct=a(e.statistics1stBrkWonPct),e.statistics1stFsretWonPct=a(e.statistics1stFsretWonPct),e.statistics1stSsretWonPct=a(e.statistics1stSsretWonPct),e.statistics1stBrkSvPct=a(e.statistics1stBrkSvPct),e.statistics1stSrvWonPct=a(e.statistics1stSrvWonPct),e.statistics1stRetWonPct=a(e.statistics1stRetWonPct),e.statistics1stTotWonPct=a(e.statistics1stTotWonPct),e.statistics1stSrvgamesWonPct=a(e.statistics1stSrvgamesWonPct),e.statistics1stRetgamesWonPct=a(e.statistics1stRetgamesWonPct),e.statistics1stTotgamesWonPct=a(e.statistics1stTotgamesWonPct),e.statistics2ndAces=a(e.statistics2ndAces),e.statistics2ndDf=a(e.statistics2ndDf),e.statistics2ndFsPct=a(e.statistics2ndFsPct),e.statistics2ndSsPct=a(e.statistics2ndSsPct),e.statistics2ndFsWonPct=a(e.statistics2ndFsWonPct),e.statistics2ndSsWonPct=a(e.statistics2ndSsWonPct),e.statistics2ndBrkWonPct=a(e.statistics2ndBrkWonPct),e.statistics2ndFsretWonPct=a(e.statistics2ndFsretWonPct),e.statistics2ndSsretWonPct=a(e.statistics2ndSsretWonPct),e.statistics2ndBrkSvPct=a(e.statistics2ndBrkSvPct),e.statistics2ndSrvWonPct=a(e.statistics2ndSrvWonPct),e.statistics2ndRetWonPct=a(e.statistics2ndRetWonPct),e.statistics2ndTotWonPct=a(e.statistics2ndTotWonPct),e.statistics2ndSrvgamesWonPct=a(e.statistics2ndSrvgamesWonPct),e.statistics2ndRetgamesWonPct=a(e.statistics2ndRetgamesWonPct),e.statistics2ndTotgamesWonPct=a(e.statistics2ndTotgamesWonPct),s.setData({statisticsData:e})}))};Page({data:{actives:"2",opposingTeam:[],advantageFlag:"",item:"",sum1:0,sum2:0,zongfen1:"",zongfen2:"",itemMode:"",itemId:"",matchId:"",matchType:"",roundNumber:"",tournamentId:"",id:"",roundTitle:"",team2ndName:"",team1stName:"",currentPanel:"SCORE",currentSet:1,getPermission:"",getPermissions:"",accountMode:"",winner:"",editor:!1,namelistSelfFlag:"N",trustFlag:"N",statisticsSelfFlag:"N",statisticsSelfData:{serveSide:1,firstServe:!0,score1:0,score2:0,tiebreakFlag:!1,currentSet:1,matchSets:[],statistics1stAces:0,statistics2ndAces:0,statistics1stDf:0,statistics2ndDf:0},statisticsSelfLog:[],scoreLog:[],uploadStatus:!0,showRollback:!1,type:"记录",expand:!1,windowHeight:700},globalData:{init:!1},bindExpand:function(t){this.setData({expand:!this.data.expand})},scheduleTap:function(t){var e=t.currentTarget.dataset.editFlag,a="../schedule/schedule?id="+this.data.matchSchedule.tournamentId+"&isHis="+this.data.isHis+"&day="+this.data.matchSchedule.scheduleDay+"&court="+this.data.matchSchedule.scheduleCourtId+"&matchInfoId="+this.data.matchInfo.id+"&editFlag="+e+"&teamId="+this.data.matchInfo.id;wx.navigateTo({url:a})},actives:function(t){"1"===t.currentTarget.dataset.num?this.setData({actives:"1"}):this.setData({actives:"2"})},tapStatistics:function(a){var s=a.currentTarget.dataset.buttonName,i=this.data.statisticsSelfData,n=this.data.statisticsSelf,c=this.data.statisticsSelfLog,o=this.data.scoreLog,d=i.serveSide,l=0,u="",S=i.currentSet,m="",g=this.data.matchInfo.team1stName,h=this.data.matchInfo.team2ndName,f=new Object;f.buttonName=s,f.serveSide=d,f.firstServe=i.firstServe,f.score1=i.score1,f.score2=i.score2,f.currentSet=i.currentSet,f.tiebreakFlag=i.tiebreakFlag,f.tiebreakSide=i.tiebreakSide;var v=JSON.parse(JSON.stringify(i.matchSets));f.matchSets=v,"firstFault"==s?(i.firstServe=!1,m=(1==d?g:h)+" 一发失误"):"ace"==s?(l=d,r(this,i,d),m=(1==d?g:h)+" 赢下这一分：Ace球"):"serveWin"==s?(l=d,r(this,i,d),m=(1==d?g:h)+" 发球得分"):"doubleFaultOpponent"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：对手双误"):"win"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：制胜分"):"forcedErrorOpponent"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：对手受迫失误"):"unforcedErrorOpponent"==s?(l=n,r(this,i,n),m=(1==n?g:h)+" 赢下这一分：对手非受迫失误"):"doubleFault"==s?(l=1==d?2:1,r(this,i,1==d?2:1),m=(1==d?g:h)+" 双发失误"):"aceOpponent"==s?(l=d,r(this,i,d),m=(1==d?g:h)+" 赢下这一分：Ace球"):"receiveFault"==s?(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?g:h)+" 接发球失误"):"winOpponent"==s?(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?h:g)+" 赢下这一分：对手制胜分"):"forcedError"==s?(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?g:h)+" 受迫失误"):"unforcedError"==s&&(l=1==n?2:1,r(this,i,1==n?2:1),m=(1==n?g:h)+" 非受迫失误"),f.resultServeSide=d,f.resultCurrentSet=i.currentSet,f.resultFirstServe=i.firstServe,f.resultScore1=i.score1,f.resultScore2=i.score2,f.resultTiebreakFlag=i.tiebreakFlag,f.resultTiebreakSide=i.tiebreakSide,f.resultMatchSets=i.matchSets,f.resultWinSide=l,l>0&&(u=1==l?g:h,f.resultWinGameFlag=i.winGameFlag,f.resultWinSetFlag=i.winSetFlag,f.resultWinMatchFlag=i.winMatchFlag,f.resultWinMatchFlag?(m=m+"；"+u+"赢下这场比赛！",f.resultScore1=i.matchSets[S-1].setPoint1,f.resultScore2=i.matchSets[S-1].setPoint2):f.resultWinSetFlag?(m=m+"；"+u+"赢下这一盘！",f.resultScore1=i.matchSets[S-1].setPoint1,f.resultScore2=i.matchSets[S-1].setPoint2):f.resultWinGameFlag&&(m=m+"；"+u+"赢下这一局！",f.resultScore1=i.matchSets[S-1].setPoint1,f.resultScore2=i.matchSets[S-1].setPoint2),i.winGameFlag=!1,i.winSetFlag=!1,i.winMatchFlag=!1),f.resultTitle=m,f.uploadStatus=!1,c.push(f),o.unshift(f),function a(s){var i=s.data.statisticsSelfLog;if(i&&i.length>0)for(var n=0;n<i.length;n++){var r=i[n];if(!r.uploadStatus){var c=new Object;c.name=s.data.matchInfo.name,c.delFlag="0",c.tournamentId=s.data.tournamentId,c.itemId=s.data.itemId,c.matchId=s.data.matchId,c.openId=s.data.openId,c.logSide=s.data.statisticsSelf,c.logIndex=n,c.currentSet=r.resultCurrentSet,c.serveSide=r.resultServeSide,c.firstServe=r.resultFirstServe,c.score1=r.resultScore1,c.score2=r.resultScore2,c.winSide=r.resultWinSide,c.winGameFlag=r.resultWinGameFlag,c.winSetFlag=r.resultWinSetFlag,c.winMatchFlag=r.resultWinMatchFlag,c.logTitle=r.resultTitle;var o=r.resultMatchSets,d="";if(o&&o.length>0)for(var l=0;l<o.length;l++)d=(d=d+(l>0)?",":"")+o[l].setPoint1+":"+o[l].setPoint2;c.setsPoint=d,c.buttonName=r.buttonName,c.tiebreakFlag=r.resultTiebreakFlag,c.tiebreakSide=r.resultTiebreakSide,e.post(t.globalData.url+"xqwl-integral/api/tourmatchstatisticsself/submit",c,(function(t){console.log("res.data.code = "+t.data.code),200==t.data.code&&(r.uploadStatus=!0,a(s))}));break}}wx.getStorageSync("removeStatisticsSelfLog_"+s.data.id),s.data.scoreLog}(this),this.setData({statisticsSelfData:i,statisticsSelfLog:c,scoreLog:o,showRollback:!0})},tapStatisticsOperation:function(t){var e=t.currentTarget.dataset.buttonName;if("switchServe"==e){var a=(n=this.data.statisticsSelfData).serveSide;n.serveSide=1==a?2:1,n.firstServe=!0,this.setData({statisticsSelfData:n})}else if("rollback"==e){var s=this.data.statisticsSelfLog,i=this.data.scoreLog,n=s.pop();i.shift();var r=!!(s&&s.length>0);this.setData({statisticsSelfData:n,statisticsSelfLog:s,scoreLog:i,showRollback:r})}},switchResult:function(t){var e=t.currentTarget.dataset.type;this.setData({type:e})},tapswitch:function(a){var s=this,i=a.currentTarget.dataset.item;this.setData({currentPanel:i}),"SCORE"==i?e.requestGet(t.globalData.url+"xqwl-integral/api/matchinfo/findMatchSet",{itemId:s.data.itemId,matchId:s.data.matchId,tournamentId:s.data.tournamentId},(function(t){for(var e=t.data.data,a=0,i=0,n=0,r=0,c=0;c<e.length;c++)n=parseInt(s.data.sum1)+parseInt(t.data.data[c].setScore1),r=parseInt(s.data.sum2)+parseInt(t.data.data[c].setScore2),t.data.data[c].setScore1>t.data.data[c].setScore2?++a:t.data.data[c].setScore1<t.data.data[c].setScore2&&++i;s.setData({list:t.data.data,opposingTeam:t.data.data,sum1:n,sum2:r,zongfen1:a,zongfen2:i})})):c(s)},selectSet:function(t){var e=Number(t.currentTarget.dataset.index);this.setData({currentSet:e});c(this)},onShow:function(){this.globalData.init},onLoad:function(a){var s=this,i=a.tournamentId,n=a.isHis,r=a.itemId,c=a.itemType,o=a.matchId,d=a.matchType,l=a.roundNumber,u=a.id,S=a.roundTitle,m=a.advantageFlag,g=a.tts,h=a.statisticsSelf,f=wx.getStorageSync("openId");wx.getSystemInfo({success:function(t){console.log("res.windowHeight = "+t.windowHeight),s.setData({windowHeight:t.windowHeight})}}),this.setData({parentData:a,itemId:r,itemType:c,matchType:d,matchId:o,roundNumber:l,tournamentId:i,openId:f,id:u,roundTitle:S,advantageFlag:m,tts:g,isHis:n,statisticsSelf:h}),function(a){e.post(t.globalData.url+"tp-base/api/matchinfo/loadTeamMatchInfoData",{sessionCode:null,tournamentId:a.data.tournamentId,itemId:a.data.itemId,id:a.data.id,team1stId:a.data.team1stId,team1stName:a.data.team1stName,team2ndId:a.data.team2ndId,team2ndName:a.data.team2ndName,matchId:a.data.matchId},(function(t){if(t.data){var e=t.data.matchInfo;e.id||(e.matchType=a.data.parentData.matchType,e.roundTitle=a.data.parentData.roundTitle,e.roundNumber=a.data.parentData.roundNumber,e.itemType=a.data.parentData.itemType,e.team1stId=team1stId,e.team1stName=team1stName,e.team2ndId=team2ndId,e.team2ndName=team2ndName,e.team1stPosition=team1stPosition,e.team2ndPosition=team2ndPosition);var s=wx.getStorageSync("statisticsSelfLog_"+a.data.id);console.log(s);var i=a.data.scoreLog;if(s&&s.length>0)for(var n=0;n<s.length;n++)i.unshift(s[n]);var r=!!(s&&s.length>0),c=a.data.statisticsSelfData,o=c.matchSets;if(s&&s.length>0){var d=s[s.length-1];c.serveSide=d.resultServeSide,c.firstServe=d.resultFirstServe,c.score1=d.resultScore1,c.score2=d.resultScore2,c.matchSets=d.resultMatchSets,c.currentSet=d.resultCurrentSet,c.tiebreakFlag=d.tiebreakFlag,c.tiebreakSide=d.tiebreakSide,c.statistics1stAces=d.statistics1stAces,c.statistics2ndAces=d.statistics2ndAces}else if(e&&e.matchSets)for(n=0;n<e.matchSets.length;n++){(d=new Object).currentSet=e.matchSets[n].currentSet,d.setPoint1=0,d.setPoint2=0,o.push(d)}var l=e.advantageFlag?e.advantageFlag:"N",u=e.tiebreakGameCount?Number(e.tiebreakGameCount):7,S=e.gameCount?Number(e.gameCount):6;a.setData({matchInfo:e,curSum:"SET"==e.accountMode?1:2,itemSum1:a.data.itemSum1,itemSum2:a.data.itemSum2,allSum2:a.data.allSum2,allSum1:a.data.allSum1,statisticsSelfData:c,statisticsSelfLog:s||[],scoreLog:i||[],showRollback:r,matchSets:o,advantageFlag:l,tiebreakGameCount:u,gameCount:S})}}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)}(s)},onUnload:function(){s(this)},onHide:function(){s(this)},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js'});require("MyMatch/pages/scoreStatisticsSelf/scoreStatisticsSelf.js");$gwx6_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_19 || [];
function gz$gwx6_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'网球记赛事-赛事信息'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#323232'],[1,'#ffffff']])
Z([[7],[3,'isShowNavi']])
Z([3,'formReset'])
Z([3,'formSubmit'])
Z([3,'contentBg'])
Z([3,'infoBg'])
Z([[2,'=='],[[7],[3,'tourType']],[1,'CTR']])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z([3,'infoBg1'])
Z(z[9])
Z(z[9])
Z(z[9])
Z([[2,'!='],[[7],[3,'tourType']],[1,'CTR']])
Z(z[19])
Z([[7],[3,'tournamentId']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_19=true;
var x=['./MyMatch/pages/tournament/tournament.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_19_1()
var oVH=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,oVH)
var cWH=_mz(z,'form',['bindreset',5,'bindsubmit',1],[],e,s,gg)
var oXH=_n('view')
_rz(z,oXH,'class',7,e,s,gg)
var aZH=_n('view')
_rz(z,aZH,'class',8,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,9,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,10,e,s,gg)){e2H.wxVkey=1
}
var b3H=_v()
_(aZH,b3H)
if(_oz(z,11,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(aZH,o4H)
if(_oz(z,12,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(aZH,x5H)
if(_oz(z,13,e,s,gg)){x5H.wxVkey=1
}
var o6H=_v()
_(aZH,o6H)
if(_oz(z,14,e,s,gg)){o6H.wxVkey=1
}
t1H.wxXCkey=1
e2H.wxXCkey=1
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
_(oXH,aZH)
var f7H=_n('view')
_rz(z,f7H,'class',15,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,16,e,s,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,17,e,s,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(f7H,o0H)
if(_oz(z,18,e,s,gg)){o0H.wxVkey=1
}
var cAI=_v()
_(f7H,cAI)
if(_oz(z,19,e,s,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(f7H,oBI)
if(_oz(z,20,e,s,gg)){oBI.wxVkey=1
}
c8H.wxXCkey=1
h9H.wxXCkey=1
o0H.wxXCkey=1
cAI.wxXCkey=1
oBI.wxXCkey=1
_(oXH,f7H)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,21,e,s,gg)){lYH.wxVkey=1
}
lYH.wxXCkey=1
_(cWH,oXH)
_(r,cWH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/tournament/tournament.wxml'] = [$gwx6_XC_19, './MyMatch/pages/tournament/tournament.wxml'];else __wxAppCode__['MyMatch/pages/tournament/tournament.wxml'] = $gwx6_XC_19( './MyMatch/pages/tournament/tournament.wxml' );
	;__wxRoute = "MyMatch/pages/tournament/tournament";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/tournament/tournament.js";define("MyMatch/pages/tournament/tournament.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var e=getApp(),a=require("../../../utils/fdUtil"),n=require("../../../utils/util"),o=function(t){var o=!t.data.tournamentInfo.id,i=t.data.tourDate,s=t.data.regEndDate,r=t.data.tourTime,l=t.data.regEndTime,u=(new Date).toISOString().split("T")[0];if("CTR"==t.data.tourType){if(i<u)return void a.showFaileAction("比赛开始日期必须大于当前日期");if(s<u)return void a.showFaileAction("报名截止日期必须大于当前日期");if(i+r<=s+l)return void a.showFaileAction("比赛开始日期必须大于报名截止日期")}n.post(e.globalData.url+"ywh-admin/api/tournamentInfo/saveOrUpdate",t.data.tournamentInfo,(function(e){if(console.log(e),wx.hideLoading(),200==e.data.code){var a=e.data.data;"CTR"==t.data.tourType?(t.setStadiumTag(t.data.tournamentInfo.stadiumsId),wx.redirectTo({url:"/pages/notice/notice?id="+a})):wx.showModal({content:o?"赛事创建成功，是否立即添加比赛项目？":"保存成功！",showCancel:o,success:function(t){t.confirm?o?wx.redirectTo({url:"/MyMatch/pages/itemInfo/itemInfo?tournamentId="+a}):wx.navigateBack({delta:0}):t.cancel&&wx.navigateBack({delta:0})}})}else wx.showModal({content:e.data.msg,showCancel:!1,success:function(t){t.confirm&&wx.navigateBack({delta:0})}})}),(function(t){wx.hideLoading(),console.error("加载失败"+t.errMsg)}),"正在加载...",!1)};Page({data:{tournamentInfo:{status:"报名中",publishFlag:"N",hiddenFlag:"N",groupShow:"N",playerShow:"N",scheduleShow:"N",regFlag:"N",tourType:"CUSTOM",subCategory:"3.0"},custom1:"选择地区",region:["选择省","选择市","选择区"],items:[{name:"团体赛",value:"团体赛"},{name:"个人赛",value:"个人赛"}],flagItems:[{name:"草稿",value:"DRAFT",checked:"true",disabled:!1},{name:"发布",value:"PUBLISH",disabled:!1},{name:"隐藏",value:"HIDDEN",disabled:!1}],tourTypeItems:[{value:"CUSTOM",name:"普通",checked:"true"},{value:"CTR",name:"CTR分级赛"}],tourType:"CUSTOM",tourCategoryItems:[{value:"青少年",name:"青少年"},{value:"成年人",name:"成年人",checked:"true"}],tourCategory:"成年人",ctrLevelItemsShow:["CTR 10-14(≈NTRP 2.0)","CTR 15-24(≈NTRP 2.5)","CTR 25-39(≈NTRP 3.0)","CTR 40-49(≈NTRP 3.5)","CTR 50-64(≈NTRP 4.0)","CTR 65-79(≈NTRP 4.5)","CTR 80-94(≈NTRP 5.0)","CTR 95+(≈NTRP 5.5)"],ctrLevelItems:[{name:"CTR 10-14(≈NTRP 2.0)",value:"2.0"},{name:"CTR 15-24(≈NTRP 2.5)",value:"2.5"},{name:"CTR 25-39(≈NTRP 3.0)",value:"3.0",checked:!0},{name:"CTR 40-49(≈NTRP 3.5)",value:"3.5"},{name:"CTR 50-64(≈NTRP 4.0)",value:"4.0"},{name:"CTR 65-79(≈NTRP 4.5)",value:"4.5"},{name:"CTR 80-94(≈NTRP 5.0)",value:"5.0"},{name:"CTR 95+(≈NTRP 5.5)",value:"5.5"}],ctrLevelItemsShowName:"CTR 25-39(≈NTRP 3.0)",ctrLevel:"3.0",ctrLevelValue:"25-39",matchTypeItems:[{value:"ND",name:"双打"},{value:"DS",name:"单打",checked:"true"},{value:"MD",name:"男双"},{value:"MS",name:"男单"},{value:"WD",name:"女双"},{value:"WS",name:"女单"},{value:"DD",name:"混双"}],matchType:"DS",matchTypeName:"单打",drawCountItems:[{value:"4",name:"4"},{value:"8",name:"8"},{value:"12",name:"12"}],drawCount:"",itemTemplates:[],regFee:"",customTags:"",titleImgUrl:"",titleShowUrl:"",bannerUrl:"",bisairi:[],startDate:"",activityDateList:[],isShowNavi:!1},globalData:{userInfo:null,sessionCode:null},onPageScroll:function(t){t.scrollTop>50?(this.setData({isShowNavi:!0}),wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(this.setData({isShowNavi:!1}),wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}))},delDate:function(t){var e=t.currentTarget.dataset.index;if(!this.data.tournamentId||this.data.isFirstShow){this.data.activityDateList.splice(e,1);var a=[];this.data.activityDateList.forEach((function(t){a.push(t.title)}));var n=a.join(",");this.data.tournamentInfo.scheduleDays=n,this.data.tournamentInfo.openingDate=this.data.activityDateList.length>0?this.data.activityDateList[0].title:"",this.setData({activityDateList:this.data.activityDateList,tournamentInfo:this.data.tournamentInfo,openingDate:this.data.activityDateList.length>0?this.data.activityDateList[0].title:""})}else this.showAlert(e,!1)},selDate:function(t){var e=t.detail.value;if(this.data.activityDateList.some((function(t){return t.title==e})))return console.log("存在符合条件的元素，停止执行"),void a.showFaileAction("请选择不同日期");var n={title:e};if(!this.data.tournamentId||this.data.isFirstShow){this.data.activityDateList.push(n);var o=[];this.data.activityDateList.forEach((function(t){o.push(t.title)}));var i=o.join(",");this.data.tournamentInfo.scheduleDays=i,this.data.tournamentInfo.openingDate=this.data.activityDateList[0].title,this.setData({activityDateList:this.data.activityDateList,tournamentInfo:this.data.tournamentInfo,openingDate:this.data.activityDateList[0].title})}else this.showAlert(n,!0)},showAlert:function(t,e){var a=this;wx.showModal({title:"确认更改比赛日",content:"是否修改比赛日？继续将清除已有编排",success:function(n){if(n.confirm){e?a.data.activityDateList.push(t):a.data.activityDateList.splice(t,1);var o=[];a.data.activityDateList.forEach((function(t){o.push(t.title)}));var i=o.join(",");a.data.tournamentInfo.scheduleDays=i,a.data.tournamentInfo.openingDate=a.data.activityDateList[0].title,a.data.tournamentInfo.openingDate=a.data.activityDateList.length>0?a.data.activityDateList[0].title:"",a.setData({activityDateList:a.data.activityDateList,tournamentInfo:a.data.tournamentInfo,openingDate:a.data.activityDateList.length>0?a.data.activityDateList[0].title:"",isFirstShow:!0})}else n.cancel}})},showHelp:function(t){var e=t.currentTarget.dataset.id;e.startsWith("help")?n.gotoHelp(e):n.gotoTxc(e)},gotoLegendUrl:function(t){var e=[];e.push(t.currentTarget.dataset.id),wx.previewImage({urls:e})},getTemplate:function(t){var a=this;n.requestGet(e.globalData.url+"tp-base/api/touritemtemplate/list",{category:"CTR"},(function(t){var e=t.data.data.records,n=[];e.forEach((function(t){n.push(t.name)})),a.setData({itemTemplates:e,itemTemplatesNameList:n})}))},tourTypeChange:function(t){console.log("radio发生change事件，携带value值为：",t.detail.value);for(var e=t.detail.value,a=this.data.tourTypeItems,n=0,o=a.length;n<o;++n)a[n].checked=a[n].value===t.detail.value;var i=this.data.tournamentInfo;i.tourType=e,"CTR"==e&&(i.category="CTR");var s=this.data.bannerUrl;"CTR"!=e||s&&s.includes("vendor/CTR/CTR-NTRP")||this.updateTourName(),this.setData({tourTypeItems:a,tourType:e,tournamentInfo:i})},tourCategoryChange:function(t){for(var e=t.detail.value,a=this.data.tourCategoryItems,n=0,o=a.length;n<o;++n)a[n].checked=a[n].value===t.detail.value;var i=this.data.tournamentInfo;i.ageGroup=e,this.setData({tourCategoryItems:a,tourCategory:e,tournamentInfo:i})},getCtrLevelValue:function(t){return 2==t?"10-14":2.5==t?"15-24":3==t?"25-39":3.5==t?"40-49":4==t?"50-64":4.5==t?"65-79":5==t?"80-94":5.5==t?"95+":void 0},ctrLevelChange:function(t){console.log("radio发生change事件，携带value值为：",t.detail.value);var e=this.data.ctrLevelItemsShow[t.detail.value],a=this.data.ctrLevelItems[t.detail.value].value,n=this.getCtrLevelValue(a);this.data.ctrLevelItems.forEach((function(e,a){a==t.detail.value?e.checked=!0:e.checked=!1}));var o=this.data.tournamentInfo;o.ctrLevel=a,o.subCategory=a;this.setData({ctrLevelItemsShowName:e,ctrLevelItems:this.data.ctrLevelItems,ctrLevel:a,ctrLevelValue:n,tournamentInfo:o}),console.log("====>>>>",this.data.ctrLevelItems),this.updateTourName()},matchTypeChange:function(t){console.log("radio发生change事件，携带value值为：",t.detail.value);for(var e=t.detail.value,a=this.data.matchTypeItems,n=this.data.matchTypeName,o=0,i=a.length;o<i;++o)a[o].checked=a[o].value===t.detail.value,a[o].value===t.detail.value&&(n=a[o].name);var s=this.data.tournamentInfo;s.matchType=e,this.setData({matchTypeItems:a,matchType:e,matchTypeName:n,tournamentInfo:s}),this.updateTourName()},changeDrawCount:function(t){var e=t.detail.value,a=this.data.tournamentInfo;a.drawCount=e,this.setData({drawCount:e,tournamentInfo:a})},drawCountChange:function(t){console.log("radio发生change事件，携带value值为：",t.detail.value);for(var e=t.detail.value,a=this.data.drawCountItems,n=0,o=a.length;n<o;++n)a[n].checked=a[n].value===t.detail.value;var i=this.data.tournamentInfo;i.drawCount=e,this.setData({drawCountItems:a,drawCount:e,tournamentInfo:i})},switchChange:function(t){var e=t.detail.value?"Y":"N",a=this.data.tournamentInfo;a.hiddenFlag=e,this.setData({tournamentInfo:a})},changeRegFee:function(t){var e=this.data.tournamentInfo;e.regFee=t.detail.value,this.setData({regFee:t.detail.value,tournamentInfo:e})},changeValue:function(t){var e=this.data.tournamentInfo;e.name=t.detail.value,this.setData({tournamentInfo:e})},changeRegContact:function(t){var e=this.data.tournamentInfo;e.regContact=t.detail.value,this.setData({tournamentInfo:e})},upLoadPic:function(a){var n=this;wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(a){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:e.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentlogo&width=500&height=400",filePath:a.tempFiles[0].path,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){if(400===(t=JSON.parse(t.data)).code)wx.showToast({title:t.msg,icon:"none",duration:2e3});else{var e=n.data.tournamentInfo;e.bannerUrl=t.data.link,n.setData({tournamentInfo:e,bannerUrl:t.data.link})}}})}})},changeLocationTitle:function(t){console.log(t);var e=t.currentTarget.dataset.index,a=t.detail.value,n=this.data.tournamentInfo;"1"==e?(console.log("index ==1"),n.location=a):n.location2=a,this.setData({tournamentInfo:n})},getLocation:function(t){var e=this;wx.chooseLocation({success:function(t){console.log("res =",t);var a=e.data.tournamentInfo;console.log("index ==1"),a.location=t.name,a.latitude=t.latitude,a.longitude=t.longitude,e.setData({tournamentInfo:a})},cancel:function(t){wx.showModal({title:"确认",content:"是否清空已选择地点？",success:function(t){if(t.confirm){console.log("用户点击确定");var a=e.data.tournamentInfo;a.location="",e.setData({tournamentInfo:a})}else t.cancel&&console.log("用户点击取消")}}),console.log("cancel",t)},complete:function(t){console.log("complete")}})},getLocation2:function(t){var e=this;wx.chooseLocation({success:function(t){console.log("res =",t);var a=e.data.tournamentInfo;console.log("index ==2"),a.location2=t.name,a.latitude2=t.latitude,a.longitude2=t.longitude,e.setData({tournamentInfo:a})},cancel:function(t){wx.showModal({title:"确认",content:"是否清空已选择地点？",success:function(t){if(t.confirm){console.log("用户点击确定");var a=e.data.tournamentInfo;a.location2="",e.setData({tournamentInfo:a})}else t.cancel&&console.log("用户点击取消")}}),console.log("cancel",t)},complete:function(t){console.log("complete")}})},bindPickerStartData:function(t){var e=this.data.bisairi;e.push(t.detail.value),this.setData({bisairi:e})},qingkong:function(t){this.setData({bisairi:[]})},bindTourDateChange:function(t){var e=this.data.tournamentInfo;e.tourDate=t.detail.value,this.setData({tourDate:t.detail.value,tournamentInfo:e})},bindTourTimeChange:function(t){var e=this.data.tournamentInfo;e.tourTime=t.detail.value,this.setData({tourTime:t.detail.value,tournamentInfo:e})},bindRegEndDateChange:function(t){var e=this.data.tournamentInfo;e.regEndDate=t.detail.value,this.setData({regEndDate:t.detail.value,tournamentInfo:e})},bindRegEndTimeChange:function(t){var e=this.data.tournamentInfo;e.regEndTime=t.detail.value,this.setData({regEndTime:t.detail.value,tournamentInfo:e})},updateTourName:function(){var t=this.data.tournamentInfo,e=this.data.ctrLevel,a=this.data.ctrLevelValue,n=this.data.matchTypeName,o=t.stadiumsName?t.stadiumsName:"";t.name=o+"XXX杯CTR"+a+"分级赛"+n+"第X站";var i="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTR/CTR-NTRP"+e+".jpg";"CTR"==this.data.tourType&&(t.bannerUrl=i),this.setData({tournamentInfo:t,bannerUrl:i})},bindProvinceChange:function(t){console.log("picker发送选择改变，携带值为",t.detail.value);var e=this.data.tournamentInfo;e.province=t.detail.value[0],e.city=t.detail.value[1],e.province&&(e.province=e.province.replace("市","").replace("省","").replace("壮族自治区","").replace("回族自治区","").replace("维吾尔自治区","").replace("特别行政区","").replace("自治区","")),e.city&&(e.city=e.city.replace("市","")),this.setData({tournamentInfo:e,stadiumsProvince:t.detail.value[0],stadiumsCity:t.detail.value[1]})},bindDateChange1:function(t){console.log("picker发送选择改变，携带值为",t.detail.value);var e=this,a=this.data.tournamentInfo.openingDate;this.data.tournamentInfo.scheduleDays&&t.detail.value!=a?wx.showModal({title:"确认更改比赛日",content:"是否修改比赛日？继续将清除已有编排",success:function(a){a.confirm?(e.data.tournamentInfo.scheduleDays=t.detail.value,e.setData({openingDate:t.detail.value})):a.cancel}}):this.setData({openingDate:t.detail.value})},checkboxChange:function(t){console.log("checkbox发生change事件，携带value值为：",t.detail.value)},bindtapRadio:function(t){var e=t.detail.value,a=this.data.itemTemplates[e].name,n=this.data.itemTemplates[e].id,o=this.data.tournamentInfo;o.templateId=n,this.setData({tournamentInfo:o,itemTemplatesName:a})},formSubmit:function(t){var e=this,a=this.data.tournamentInfo,n=a.regContact,i=a.location,s=(a.location2,a.openingDate,a.name),r=this.data.tourType,l=(a.hiddenFlag,this.data.bannerUrl),u=this.data.tourDate,c=this.data.tourTime,d=this.data.regFee,m=this.data.regEndDate,h=this.data.regEndTime?this.data.regEndTime:"00:00",v=this.data.ctrLevel,f=this.data.matchType,g=this.data.drawCount;a.bannerUrl=l,a.templateId||"CTR"!=r?g||"CTR"!=r?s?u||"CTR"!=r?c&&"00:00"!=c||"CTR"!=r?m||"CTR"!=r?h&&"00:00"!=h||"CTR"!=r?a.province&&"全部"!=a.province&&a.city&&"全部"!=a.city?i?null!=n&&""!=n?(a.ownerOpenid=a.ownerOpenid?a.ownerOpenid:this.data.openId,"CTR"==r&&(d*=100,a.infoTime=u+" "+c,a.openingDate=u,a.regEndTime=m+" "+h,a.ctrLevel=v,a.matchType=f,a.drawCount=g,a.regFee=d,a.infoFee=d.toString()),this.setData({tournamentInfo:a}),a.bannerUrl?(wx.showLoading({title:"提交中",mask:!0}),o(this)):wx.showModal({title:"确认",content:"确定不上传赛事分享图吗？",success:function(t){if(t.confirm)console.log("用户点击确定"),o(e);else if(t.cancel)return void console.log("用户点击取消")}})):wx.showModal({title:"错误",showCancel:!1,content:"请填写联系方式",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"CTR"==r?"请选择场馆":"请选择赛事地点",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请选择比赛城市",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请选择报名截止时间",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请选择报名截止日期",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请选择比赛开始时间",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请选择比赛开始日期",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请填写赛事名称",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请填写比赛人数",success:function(t){}}):wx.showModal({title:"错误",showCancel:!1,content:"请选择赛制模板",success:function(t){}})},formReset:function(){console.log("form发生了reset事件")},deleteClick:function(t){var e=this;wx.showModal({title:"删除确认",content:"删除后将无法恢复，请确认是否继续？",success:function(t){if(t.confirm){var a=e.data.tournamentInfo;a.delFlag="1",e.setData({tournamentInfo:a}),o(e)}else t.cancel}})},gotoProduct:function(){n.gotoProduct("119016061")},selStadium:function(){var t=this,e=this.data.stadiumsProvince?this.data.stadiumsProvince:"",a=this.data.stadiumsCity?this.data.stadiumsCity:"";wx.navigateTo({url:"../../pages/tournamentStadiumList/tournamentStadiumList?province="+e+"&city="+a,events:{acceptDataFromStadiumList:function(e){var a=e.data,n=t.data.tournamentInfo;n.stadiumsId=a.id,n.stadiumsLatitude=a.latitude,n.stadiumsLongitude=a.longitude,n.stadiumsAddress=a.stadiumsAddress,n.stadiumsName=a.stadiumsName,n.location=a.stadiumsAddress&&"null"!=a.stadiumsAddress&&"undefine"!=a.stadiumsAddress?a.stadiumsAddress:a.stadiumsName,n.latitude=a.latitude,n.longitude=a.longitude,n.province=a.province,n.city=a.city,n.province&&(n.province=n.province.replace("市","").replace("省","").replace("壮族自治区","").replace("回族自治区","").replace("维吾尔自治区","").replace("特别行政区","").replace("自治区","")),n.city&&(n.city=n.city.replace("市","")),console.log("====>>",n),t.setData({tournamentInfo:n,stadiumsProvince:a.province,stadiumsCity:a.city}),t.updateTourName()}},success:function(t){}})},setStadiumTag:function(t){n.post(getApp().globalData.wqjUrl+"client/stadiums/category",{category:t},(function(t){console.log("场馆标记",t)}))},onLoad:function(t){if(wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}),this.getTemplate(),t.type){var o={detail:{value:t.type}};this.tourTypeChange(o)}t.from&&this.setData({from:t.from}),console.log("options.clubId = "+t.clubId),console.log("options.tournamentId = "+t.tournamentId);var i=wx.getStorageSync("openId");this.setData({tournamentId:t.tournamentId,clubId:t.clubId,openId:i,startDate:a.getNowFormatDate()}),function(t,o){if(console.log("initData tournamentId = "+o),null==o||""==o){var i=n.formatDate(new Date),s=t.data.tournamentInfo;s.clubId=t.data.clubId,s.openingDate=i,s.ageGroup=t.data.tourCategory;var r=wx.getStorageSync("province"),l=wx.getStorageSync("city"),u=wx.getStorageSync("stadiumsProvince"),c=wx.getStorageSync("stadiumsCity");r&&(s.province=r,s.city=l,t.data.stadiumsProvince=u||"",t.data.stadiumsCity=c||"");var d=e.getProfile();d&&d.mobile&&(s.regContact=d.mobile),t.data.activityDateList=[{title:a.getNowFormatDate()}];var m=[];t.data.activityDateList.forEach((function(t){m.push(t.title)}));var h=m.join(",");return s.scheduleDays=h,t.setData({activityDateList:t.data.activityDateList,openingDate:i,tournamentInfo:s}),void("CTR"==t.data.tourType&&(t.setData({tourDate:i,tourTime:"00:00",regEndDate:i,regEndTime:"00:00",tournamentInfo:s}),t.updateTourName()))}n.requestGet(e.globalData.url+"xqwl-competition/api/tournamentInfo/detail",{id:o},(function(e){var a=e.data.data,o=a.tags,i=t.data.items,s="",r=(t.data.regionArray,a.publishFlag,a.hiddenFlag,t.data.flagItems),l=(a.bannerUrl,a.openingDate),u=n.replaceSpecialChar(a.name),c=a.infoFee>0?a.infoFee:0;a.name=u,a.regFee=c;var d=a.scheduleDays?a.scheduleDays.split(","):[],m=[];d.forEach((function(t){var e={title:t};m.push(e)})),t.data.activityDateList=m;var h=a.tourType;"CTR"==h&&t.data.tourTypeItems.forEach((function(t){t.value==h?t.checked=!0:t.checked=!1}));var v=a.subCategory,f="CTR 25-39(≈NTRP 3.0)";t.data.ctrLevelItems.forEach((function(t){t.value==v?(t.checked=!0,f=t.name):t.checked=!1})),a.ctrLevel=v;var g=a.ageGroup;t.data.tourCategoryItems.forEach((function(t){t.value==g?t.checked=!0:t.checked=!1}));var p=a.matchType;t.data.matchTypeItems.forEach((function(t){t.value==p?t.checked=!0:t.checked=!1}));var T=a.infoDrawSize;a.drawCount=T,t.data.drawCountItems.forEach((function(t){t.value==T?t.checked=!0:t.checked=!1}));var I=a.templateId,D="";if(a.templateId=I,t.data.itemTemplates.forEach((function(t){t.id==I&&(D=t.name)})),null!=o){var y=new Array;y=o.split(" ");for(var C=0;C<y.length;C++)if(null!=y[C]&&""!=y[C]){for(var w=!0,L=0;L<i.length;L++)if(y[C]==i[L].value){i[L].checked=!0,w=!1;break}w&&(s=s+y[C]+" ")}}a.openingDate;var R=a.regEndTime.split(" "),b=a.infoTime.split(" ");"isNew"==t.data.from&&(a.id="",a.settledAmount=null,a.settledTime=null,a.stMatchcountMd=0,a.stMatchcountMs=0,a.stMatchcountWd=0,a.stMatchcountWs=0,a.stWocountMd=0,a.stWocountMs=0,a.stWocountWd=0,a.stWocountWs=0,a.viewCounts=0,a.regWxacodeUrl=null,a.publishFlag="N",a.homeWxacodeUrl=null,a.drawCount=0,a.gameCount=0,a.playerCount=0,a.playerFemaleCount=0,a.playerMaleCount=0,a.createMethod="小程序",a.regStatus="报名中",a.liveRoomId="",t.data.tournamentId=""),t.setData({tournamentId:t.data.tournamentId,tournamentInfo:a,itemTemplatesName:D,ctrLevelItemsShowName:f,tourDate:b.length>1?b[0]:"",tourTime:b.length>1?b[1]:"",regEndDate:R.length>1?R[0]:"",regEndTime:R.length>1?R[1]:"",ctrLevelItems:t.data.ctrLevelItems,ctrLevel:v,tourType:"CTR"==a.tourType?"CTR":"CUSTOM",ageGroup:a.ageGroup,matchType:a.matchType,drawCount:a.drawCount,activityDateList:t.data.activityDateList,tourTypeItems:t.data.tourTypeItems,tourCategoryItems:t.data.tourCategoryItems,matchTypeItems:t.data.matchTypeItems,drawCountItems:t.data.drawCountItems,scheduleDays:a.scheduleDays,albumTags:a.albumTags,ssPrice:a.albumExpensesBaseFee,status:a.status,name:n.replaceSpecialChar(a.name),regFee:c,bannerUrl:a.bannerUrl,openingDate:l,regionIndex:0,customTags:s,items:i,flagItems:r})}))}(this,this.data.tournamentId)},onReady:function(){},onShow:function(){},setUrl:function(t,a){console.info(t+" "+a),this.setData({titleImgUrl:t,titleShowUrl:e.globalData.imagesUrl+a})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/tournament/tournament.js'});require("MyMatch/pages/tournament/tournament.js");$gwx6_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_20 || [];
function gz$gwx6_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchmove'])
Z([3,'searchContainer'])
Z([a,[3,'height:'],[[2,'-'],[[2,'-'],[[7],[3,'screenHight']],[[7],[3,'statusBarHeight']]],[1,80]],[3,'rpx;']])
Z([[2,'>'],[[6],[[7],[3,'filteredList']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'filteredList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_20=true;
var x=['./MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_20_1()
var aDI=_mz(z,'view',['catchtouchmove',0,'class',1,'style',1],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,3,e,s,gg)){tEI.wxVkey=1
}
var eFI=_v()
_(aDI,eFI)
if(_oz(z,4,e,s,gg)){eFI.wxVkey=1
}
tEI.wxXCkey=1
eFI.wxXCkey=1
_(r,aDI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'] = [$gwx6_XC_20, './MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'];else __wxAppCode__['MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml'] = $gwx6_XC_20( './MyMatch/pages/tournamentStadiumList/tournamentStadiumList.wxml' );
	;__wxRoute = "MyMatch/pages/tournamentStadiumList/tournamentStadiumList";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js";define("MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../utils/fdUtil");var t=require("../../../utils/util");Page({data:{name:"",latitude:"",longitude:"",province:"",city:"",areaShow:"选择城市",isSelAllCity:!0,stadiumList:[]},allCityBtnAction:function(){this.setData({isSelAllCity:!0,areaShow:"选择城市",province:"",city:"",stadiumList:[]}),this.getStadiumList()},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,i=a[0],e="";a.length>=2&&(e=a[1]),this.setData({areaShow:i+e,province:i,city:e,isSelAllCity:!1,stadiumList:[]}),this.getStadiumList()},getSearch:function(t){var a=t.detail.value;this.setData({searchText:a}),this.getStadiumList()},getStadiumList:function(){var a={keywords:this.data.searchText?this.data.searchText:"",latitude:this.data.latitude,longitude:this.data.longitude,province:this.data.province,city:this.data.city};console.log("=====>>>>",a);var i=this;t.requestGet(getApp().globalData.wqjUrl+"client/stadiums/getStadiumsListByWQJ",a,(function(t){200==t.data.code&&i.setData({stadiumList:t.data.data,filteredList:t.data.data})}))},gotoStadiums:function(){t.gotoLink("#小程序://网球记场馆/sqyHTT6XtlFSm1e","WXAPP","场馆预定","venue")},selItemAction:function(t){var a=t.currentTarget.dataset.dict;a.province=this.data.province,a.city=this.data.city,this.getOpenerEventChannel().emit("acceptDataFromStadiumList",{data:a}),wx.navigateBack()},onLoad:function(t){console.log("==============>>>>",getApp().globalData),getApp().globalData.latitude&&this.setData({latitude:getApp().globalData.latitude,longitude:getApp().globalData.longitude}),t.province&&this.setData({areaShow:t.province+t.city,province:t.province,city:t.city}),this.getStadiumList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js'});require("MyMatch/pages/tournamentStadiumList/tournamentStadiumList.js");$gwx6_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_21 || [];
function gz$gwx6_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_21=true;
var x=['./MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.wxml'] = [$gwx6_XC_21, './MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.wxml'];else __wxAppCode__['MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.wxml'] = $gwx6_XC_21( './MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.wxml' );
	;__wxRoute = "MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.js";define("MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{list:[],current:1},onLoad:function(t){var a=t.id,e=t.tournamentId;this.setData({id:a,tournamentId:e}),this.getList()},scroll:function(t){this.setData({scrollTop:t.detail.scrollTop})},onReady:function(){},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData?(this.data.time,this.getList()):this.setData({hasMoreData:this.data.hasMoreData})},getList:function(){var e=this;e.setData({current:1,list:[]});var r={matchId:e.data.id,tournamentId:e.data.tournamentId};a.requestGet(t.globalData.url+"xqwl-integral/api/tourmatchinfolog/listByMatchId",r,(function(t){!function(t,a,e){var r=t.data.data,n=1,s=!0;1==t.data.current&&(r=[]);var i=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(s=!1,n=e.data.data.current):e.data.data.current<e.data.data.pages&&(s=!0,n=e.data.data.current+1)),r=r.concat(i),t.data.hasMoreData=s,t.setData({current:n,list:r})}(e,t.data.data,t)}))}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.js'});require("MyMatch/pages/viewMatchScoreLog/viewMatchScoreLog.js");$gwx6_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_22 || [];
function gz$gwx6_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'indexs'])
Z([[7],[3,'club']])
Z([[6],[[7],[3,'item']],[3,'playerName']])
Z(z[1])
Z([[7],[3,'tour']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_22=true;
var x=['./MyMatch/pages/RankingList/RankingList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_22_1()
var xII=_n('view')
_rz(z,xII,'class',0,e,s,gg)
var oJI=_v()
_(xII,oJI)
var fKI=function(hMI,cLI,oNI,gg){
var oPI=_v()
_(oNI,oPI)
if(_oz(z,3,hMI,cLI,gg)){oPI.wxVkey=1
}
oPI.wxXCkey=1
return oNI
}
oJI.wxXCkey=2
_2z(z,2,fKI,e,s,gg,oJI,'item','indexs','')
var lQI=_v()
_(xII,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_v()
_(bUI,xWI)
if(_oz(z,6,eTI,tSI,gg)){xWI.wxVkey=1
}
xWI.wxXCkey=1
return bUI
}
lQI.wxXCkey=2
_2z(z,5,aRI,e,s,gg,lQI,'item','indexs','')
_(r,xII)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/RankingList/RankingList.wxml'] = [$gwx6_XC_22, './MyMatch/pages/RankingList/RankingList.wxml'];else __wxAppCode__['MyMatch/pages/RankingList/RankingList.wxml'] = $gwx6_XC_22( './MyMatch/pages/RankingList/RankingList.wxml' );
	;__wxRoute = "MyMatch/pages/RankingList/RankingList";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/RankingList/RankingList.js";define("MyMatch/pages/RankingList/RankingList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),a=getApp(),e=require("../../../utils/util");Page({data:{startData:"",endData:"",clubId:"",openId:"",index:"1",List:[],type:"单打",club:"",tour:"",status:"1",field:"2"},sort:function(t){var a=t.currentTarget.dataset.status,e=t.currentTarget.dataset.field;1==a?this.setData({status:2}):2==a&&this.setData({status:1}),this.setData({field:e}),this.getClublist(this.data.type,this.data.startData,this.data.endData,this.data.status,this.data.field)},bindPickerStartData:function(t){this.setData({startData:t.detail.value}),this.getClublist(this.data.type,this.data.startData,this.data.endData,this.data.status,this.data.field)},bindPickerEndData:function(t){this.setData({endData:t.detail.value}),this.getClublist(this.data.type,this.data.startData,this.data.endData,this.data.status,this.data.field)},getClublist:function(s,i,d,n,u){wx.showLoading({title:"加载中..."});var l=this;i&&(i={kaishi:i}),d&&(d={jieshu:d}),s&&(s={type:s}),n&&(n={status:n}),u&&(u={field:u}),e.posts(a.globalData.url+"xqwl-club/api/info/clublist",t(t(t(t(t({openId:l.data.openId,clubId:l.data.clubId},i),d),s),n),u),(function(t){wx.hideLoading(),200===t.data.code?l.setData({club:t.data.data.club,tour:t.data.data.tour}):wx.showToast({title:t.msg,icon:"none",duration:2e3})}))},active:function(t){var a=t.currentTarget.dataset.index,e=t.currentTarget.dataset.type;this.setData({index:a,type:e}),this.getClublist(e,this.data.startData,this.data.endData,this.data.status,this.data.field)},onLoad:function(t){var a=t.clubId,e=wx.getStorageSync("openId");this.setData({clubId:a,openId:e}),function(t){var a=new Date,e=a.getFullYear(),s=a.getMonth()+1,i=a.getDate(),d=e+"-"+(s=s<10?"0"+s.toString():s)+"-"+i;a.setMonth(a.getMonth()-1);e=a.getFullYear(),s=a.getMonth()+1,i=a.getDate();var n=e+"-"+(s=s<10?"0"+s.toString():s)+"-"+i;t.setData({startData:n,endData:d})}(this),this.getClublist("单打",this.data.startData,this.data.endData,this.data.status,this.data.field)},onShow:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/RankingList/RankingList.js'});require("MyMatch/pages/RankingList/RankingList.js");$gwx6_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_23 || [];
function gz$gwx6_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formSubmit'])
Z([3,'registion-form'])
Z([[2,'==='],[[7],[3,'itemType']],[1,'TEAM']])
Z([[7],[3,'players']])
Z([3,'top-inner'])
Z([3,'bindTimeChange'])
Z([[7],[3,'index']])
Z([3,'21:01'])
Z([3,'date'])
Z([3,'09:01'])
Z([3,'width:100%;height:100%'])
Z([[7],[3,'time']])
Z([[2,'==='],[[6],[[7],[3,'Data']],[3,'fieldBirthday']],[1,'M']])
Z(z[2])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_23=true;
var x=['./MyMatch/pages/addTeam/addTeam.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_23_1()
var fYI=_mz(z,'form',['catchsubmit',0,'class',1],[],e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,2,e,s,gg)){cZI.wxVkey=1
}
var o2I=_v()
_(fYI,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_n('view')
_rz(z,e8I,'class',4,l5I,o4I,gg)
var o0I=_mz(z,'picker',['bindchange',5,'data-index',1,'end',2,'mode',3,'start',4,'style',5,'value',6],[],l5I,o4I,gg)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,12,l5I,o4I,gg)){xAJ.wxVkey=1
}
xAJ.wxXCkey=1
_(e8I,o0I)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,13,l5I,o4I,gg)){b9I.wxVkey=1
}
b9I.wxXCkey=1
_(a6I,e8I)
return a6I
}
o2I.wxXCkey=2
_2z(z,3,c3I,e,s,gg,o2I,'item','index','')
var h1I=_v()
_(fYI,h1I)
if(_oz(z,14,e,s,gg)){h1I.wxVkey=1
}
cZI.wxXCkey=1
h1I.wxXCkey=1
_(r,fYI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/addTeam/addTeam.wxml'] = [$gwx6_XC_23, './MyMatch/pages/addTeam/addTeam.wxml'];else __wxAppCode__['MyMatch/pages/addTeam/addTeam.wxml'] = $gwx6_XC_23( './MyMatch/pages/addTeam/addTeam.wxml' );
	;__wxRoute = "MyMatch/pages/addTeam/addTeam";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/addTeam/addTeam.js";define("MyMatch/pages/addTeam/addTeam.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),a=getApp(),l=require("../../../utils/util"),i=function(e,t){if(0==t){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==t)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==t)return parseInt(e.substr(16,1))%2==1?"M":"F";if(3==t){var a=new Date,l=a.getFullYear(),i=a.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<l&&i++,i}};Page({data:{team:"",title:"",players:"",captain:"",item:"",setsType:"",xuanze:!1,items:{},dele:[]},selectName:function(e){var t=e.currentTarget.dataset.index;this.setData({indexs:t,xuanze:!0}),wx.navigateTo({url:"/register/pages/applicant/applicant?matchId="+this.data.matchId+"&xiangmuId="+this.data.team.id+"&index="+this.data.indexs})},up:function(e){var t=this.data.players,a={},l={},i=parseInt(e.currentTarget.dataset.index);0===i||(a=this.data.players[i-1],l=this.data.players[i],t[i-1]=l,t[i]=a,this.setData({players:t}))},down:function(e){var t=this.data.players,a={},l={},i=parseInt(e.currentTarget.dataset.index);i===this.data.players.length-1||(a=this.data.players[i+1],l=this.data.players[i],t[i+1]=l,t[i]=a,this.setData({players:t}))},uploader:function(e){var l=this,i=this.data.players;wx.chooseImage({count:6,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(r){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var s=0;s<r.tempFiles.length;s++)if(r.tempFiles[s].size>172800)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;wx.uploadFile({url:a.globalData.url+"blade-resource/oss/endpoint/check-put-file",filePath:r.tempFilePaths[0],name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):(i[e].photoUrl=t.data.link,l.setData({players:i}))}})}})},inputValue:function(e){var t=e.currentTarget.id,a=e.detail.value,l=e.currentTarget.dataset.index,r=this.data.players;if("fieldName"===t)for(var s=0;s<r.length;s++)l===s&&(r[l].name=a,r[l].leaderFlag=0==l?"Y":"N",this.setData({players:r}));else if("teamName"===t){var n=a;if(""==n)return void wx.showToast({title:"团队名称不能为空",icon:"none",duration:2e3});var d=this.data.item;d.name=n,this.setData({item:d})}else if("shortTitle"===t){var o=a,m=this.data.item;m.shortTitle=o,this.setData({shortTitle:m})}else if("fieldOld"===t)for(var u=0;u<r.length;u++)l===u&&(r[l].old=a,this.setData({players:r}));else if("photoUrl"===t)this.uploader(l);else if("fieldUnit"===t)for(var h=0;h<r.length;h++)l===h&&(r[l].unit=a,this.setData({players:r}));else if("fieldMobile"===t)for(var p=0;p<r.length;p++)l===p&&(r[l].mobile=a,this.setData({players:r}));else if("fieldIdcard"===t){for(var f=0;f<r.length;f++)if(l===f){if(r[l].idcard=a,i(a,0)){var y=i(a,1),c=i(a,2),g=i(a,3);r[l].birthday=y,r[l].sex=c,r[l].old=g}this.setData({players:r})}}else if("fieldMemo1"===t)for(var v=0;v<r.length;v++)l===v&&(r[l].memo1=a,this.setData({players:r}));else if("fieldMemo2"===t)for(var b=0;b<r.length;b++)l===b&&(r[l].memo2=a,this.setData({players:r}));else if("fieldMemo3"===t)for(var I=0;I<r.length;I++)l===I&&(r[l].memo3=a,this.setData({players:r}));else if("fieldMemo4"===t)for(var D=0;D<r.length;D++)l===D&&(r[l].memo4=a,this.setData({players:r}));else if("fieldMemo5"===t)for(var x=0;x<r.length;x++)l===x&&(r[l].memo5=a,this.setData({players:r}));else if("fieldMemo6"===t)for(var T=0;T<r.length;T++)l===T&&(r[l].memo6=a,this.setData({players:r}));else if("fieldMemo7"===t)for(var w=0;w<r.length;w++)l===w&&(r[l].memo7=a,this.setData({players:r}));else if("fieldMemo8"===t)for(var N=0;N<r.length;N++)l===N&&(r[l].memo8=a,this.setData({players:r}));else if("fieldMemo9"===t)for(var F=0;F<r.length;F++)l===F&&(r[l].memo9=a,this.setData({players:r}));else if("fieldMemo10"===t)for(var M=0;M<r.length;M++)l===M&&(r[l].memo10=a,this.setData({players:r}));else if("fieldLevel"===t)for(var S=0;S<r.length;S++)l===S&&(r[l].level=a,this.setData({players:r}));"shortTitle"!==t&&"teamName"!==t&&(r[l].tournamentId=this.data.team.tournamentId,r[l].itemId=this.data.team.id)},radioChange:function(e){var t=e.currentTarget.dataset,a=t.index,l=t.captain,i=this.data.players;if(l)i[0].sex=e.detail.value,this.setData({players:i});else for(var r=0;r<i.length;r++)a===r&&(i[a].sex=e.detail.value,this.setData({players:i}))},bindTimeChange:function(e){var t=this.data.players;t[e.currentTarget.dataset.index].birthday=e.detail.value,this.setData({players:t})},sub:function(t){var i=this,r=this,s=(this.data.team.name,this.data.title,{}),n="";if("TEAM"===this.data.itemType&&(this.data.item.name||(n="队伍名不能为空")),n)return wx.showToast({title:n,icon:"none",duration:3e3}),!1;s="{}"===JSON.stringify(this.data.items)?this.data.item:this.data.items;var d=e(e({},s),{},{players:this.data.players,itemId:this.data.team.id,tournamentId:this.data.team.tournamentId,teamType:this.data.itemType});l.post(a.globalData.url+"xqwl-competition/api/itemInfo/update",{entity:d,tournamentId:this.data.matchId},(function(e){wx.getStorageSync("openId"),i.data.team.tournamentId;200===e.data.code&&wx.redirectTo({url:"/pages/player/player?id="+r.data.matchId+"&openId="+r.data.openId+"&title="+r.data.title+"&itemId="+i.data.team.id})}))},onLoad:function(e){var t=e.title;"undefined"==t&&(t="");var a=wx.getStorageSync("openId"),l=e.matchId,i=e.team,r=e.setsType,s=e.itemType;if(e.team){i=JSON.parse(e.team),this.setData({team:i,matchId:l,openId:a,setsType:r,itemType:s});var n=[];if("INDIVIDUAL"===this.data.itemType)if("null"===this.data.setsType||"S"===this.data.setsType.substring(0,1))n.push({birthday:null,catId:null,createBy:null,createDate:null,delFlag:"",id:"",idcard:"",itemId:"",leaderFlag:"",level:null,memo1:null,memo2:null,memo3:null,memo4:null,memo5:null,memo6:null,memo7:null,memo8:null,memo9:null,memo10:null,mobile:"",name:"",old:"",photoUrl:null,remarks:null,sex:"",teamId:"",teamOrderNumber:null,tournamentId:"",unit:"",updateBy:null,updateDate:""});else for(var d=0;d<2;d++)n.push({birthday:null,catId:null,createBy:null,createDate:null,delFlag:"",id:"",idcard:"",itemId:"",leaderFlag:"",level:null,memo1:null,memo2:null,memo3:null,memo4:null,memo5:null,memo6:null,memo7:null,memo8:null,memo9:null,memo10:null,mobile:"",name:"",old:"",photoUrl:null,remarks:null,sex:"",teamId:"",teamOrderNumber:null,tournamentId:"",unit:"",updateBy:null});else for(var o=0;o<2;o++)n.push({birthday:null,catId:null,createBy:null,createDate:null,delFlag:"",id:"",idcard:"",itemId:"",leaderFlag:"",level:null,memo1:null,memo2:null,memo3:null,memo4:null,memo5:null,memo6:null,memo7:null,memo8:null,memo9:null,memo10:null,mobile:"",name:"",old:"",photoUrl:null,remarks:null,sex:"",teamId:"",teamOrderNumber:null,tournamentId:"",unit:"",updateBy:null});this.setData({players:n,item:{createBy:null,createDate:"",delFlag:"0",eliminationPosition:"",groupPosition:"",groupRanking:"",groupTitle:"",id:"",isSeeded:null,itemId:"",itemName:"",itemRank:null,luckyloserPosition:null,name:"",orderNumber:null,playerMaxNo:"",players:[],position:null,regApplyId:null,remarks:null,rubberGroupPosition:null,rubberGroupRanking:null,rubberGroupTitle:null,seedNumber:null,status:null,swissRanking:"",teamState:"",teamType:"",tournamentId:"",tournamentName:"",unit:"",updateBy:null,updateDate:"",url:[]}})}},dele:function(e){var t=this.data.players,a=parseInt(e.currentTarget.dataset.index);t[a].delFlag=1;var l=t.splice(a,1),i=this.data.dele;i=i.concat(l),this.setData({players:t,dele:i})},tianjia:function(e){var t=this.data.players;t.push(t[0]);var a=JSON.parse(JSON.stringify(t[t.length-1]));a.name="",a.id="",a.old="",a.photoUrl="",a.sex="",a.unit="",a.teamOrderNumber="",a.remarks="",a.mobile="",a.idcard="",a.birthday="",t[t.length-1]=a,this.setData({players:t})},onShow:function(){if(this.data.xuanze){var e=JSON.parse(this.data.mydata),t=this.data.index1,a=this.data.players;a[t].name=e.name,"M"===e.sex?a[t].sex="M":"F"===e.sex&&(a[t].sex="F"),a[t].old=e.old,a[t].birthday=e.birthday,a[t].unit=e.unit,a[t].photoUrl=e.photoUrl,a[t].mobile=e.mobile,a[t].idcard=e.idcard,a[t].birthday=e.birthday,a[t].leaderFlag=e.leaderFlag,this.setData({players:a})}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/addTeam/addTeam.js'});require("MyMatch/pages/addTeam/addTeam.js");$gwx6_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_24 || [];
function gz$gwx6_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'formSubmit'])
Z([3,'registion-form'])
Z([[7],[3,'arrName']])
Z([[2,'=='],[[7],[3,'type']],[1,'D']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_24=true;
var x=['./MyMatch/pages/addTeamBatch/addTeamBatch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_24_1()
var fCJ=_mz(z,'form',['catchsubmit',0,'class',1],[],e,s,gg)
var hEJ=_v()
_(fCJ,hEJ)
var oFJ=function(oHJ,cGJ,lIJ,gg){
var tKJ=_v()
_(lIJ,tKJ)
if(_oz(z,3,oHJ,cGJ,gg)){tKJ.wxVkey=1
}
tKJ.wxXCkey=1
return lIJ
}
hEJ.wxXCkey=2
_2z(z,2,oFJ,e,s,gg,hEJ,'item','index','')
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,4,e,s,gg)){cDJ.wxVkey=1
}
cDJ.wxXCkey=1
_(r,fCJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/addTeamBatch/addTeamBatch.wxml'] = [$gwx6_XC_24, './MyMatch/pages/addTeamBatch/addTeamBatch.wxml'];else __wxAppCode__['MyMatch/pages/addTeamBatch/addTeamBatch.wxml'] = $gwx6_XC_24( './MyMatch/pages/addTeamBatch/addTeamBatch.wxml' );
	;__wxRoute = "MyMatch/pages/addTeamBatch/addTeamBatch";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/addTeamBatch/addTeamBatch.js";define("MyMatch/pages/addTeamBatch/addTeamBatch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=getApp(),a=require("../../../utils/util"),l=function(e,t){if(0==t){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==t)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==t)return parseInt(e.substr(16,1))%2==1?"M":"F";if(3==t){var a=new Date,l=a.getFullYear(),i=a.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<l&&i++,i}},i=function(e){wx.showToast({title:e,icon:"none",duration:3e3})};Page({data:{itemInfo:"",txtTeams:"",title:"",players:"",captain:"",item:"",setsType:"",xuanze:!1,items:{},dele:[],arr:[{id:1,name:"姓名"},{id:2,name:"电话"},{id:3,name:"身份证号"},{id:4,name:"单位"}],boxWeight:750,boxHeight:0,height:352,selectId:0,col:4,arrName:[""],arrTel:[""],arrIdcard:[""],arrUnit:[""],arrName2:[""],arrTel2:[""],arrIdcard2:[""],arrUnit2:[""]},selectName:function(e){var t=e.currentTarget.dataset.index;this.setData({indexs:t,xuanze:!0}),wx.navigateTo({url:"/register/pages/applicant/applicant?matchId="+this.data.tournamentId+"&xiangmuId="+this.data.itemInfo.id+"&index="+this.data.indexs})},bindPasteText:function(e){var t=e.detail.value;this.setData({txtTeams:t})},bindAnalyse:function(e){console.log(this.data.txtTeams);var t=this.data.txtTeams;if(t){for(var a=[],l=t.split("\n"),i=0;i<l.length;i++){var r=l[i].trim();if(-1==r.indexOf("#接龙"))if(0!=r.indexOf("例 "))if(0!=r.length)if(1==(s=r.split(" ")).length&&s[0].length>5)l.splice(i,1),i--;else{if(null!=s&&s.length>0){s[0].indexOf(".")==s[0].length-1&&s.splice(0,1);for(var n=0;n<s.length;n++)0!=s[n].length||(l.splice(n,1),n--);a.push(s)}console.log(a)}else l.splice(i,1),i--;else l.splice(i,1),i--;else l.splice(i,1),i--}if(a&&a.length>0){var s=a[0],d=-1,u=-1,o=-1,m=-1;for(i=0;i<s.length;i++){if(!0!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(s[i].split("/")[0])){!0!==/^1[3-9]\d{9}$/.test(s[i].split("/")[0])?d<0?d=i:m<0&&(m=i):(u=i,console.log("电话字段序号："+i))}else o=i,console.log("身份证字段序号："+i)}var h=[],p=[],f=[],c=[],g=[],y=[],v=[],I=[],x=this.data.type;for(i=0;i<a.length;i++){if(d>=0)if("D"==x){var D=a[i][d].split("/");h.push(D[0]),D.length>1?g.push(D[1]):g.push("")}else h.push(a[i][d]);if(u>=0)if("D"==x)if(a[i][u]){var T=a[i][u].split("/");p.push(T[0]),T.length>1?y.push(T[1]):y.push("")}else p.push(""),y.push("");else p.push(a[i][u]);else p.push(""),"D"==x&&y.push("");if(o>=0)if("D"==x)if(a[i][o]){var b=a[i][o].split("/");f.push(b[0]),b.length>1?v.push(b[1]):v.push("")}else arrIdcard1.push(""),v.push("");else f.push(a[i][d]);else f.push(""),"D"==x&&v.push("");if(m>=0)if("D"==x)if(a[i][m]){var N=a[i][m].split("/");c.push(N[0]),N.length>1?I.push(N[1]):I.push("")}else arrUnit1.push(""),I.push("");else c.push(a[i][m]);else c.push(""),"D"==x&&I.push("")}this.setData({arrName:h,arrTel:p,arrIdcard:f,arrUnit:c,arrName2:g,arrTel2:y,arrIdcard2:v,arrUnit2:I,indexName:d,indexTel:u,indexIdcard:o,indexUnit:m})}}},modifyPlayer:function(e){var t=e.currentTarget.dataset.id,a=e.currentTarget.dataset.index,l=e.detail.value,i=this.data.arrName,r=this.data.arrTel,n=this.data.arrIdcard,s=this.data.arrUnit,d=this.data.arrName2,u=this.data.arrTel2,o=this.data.arrIdcard2,m=this.data.arrUnit2;"name"==t&&(i[a]=l),"tel"==t&&(r[a]=l),"idcard"==t&&(n[a]=l),"unit"==t&&(s[a]=l),"name2"==t&&(d[a]=l),"tel2"==t&&(u[a]=l),"idcard2"==t&&(o[a]=l),"unit2"==t&&(m[a]=l),this.setData({arrName:i,arrTel:r,arrIdcard:n,arrUnit:s,arrName2:d,arrTel2:u,arrIdcard2:o,arrUnit2:m})},inputValue:function(e){var t=e.currentTarget.id,a=e.detail.value,i=e.currentTarget.dataset.index,r=this.data.players;if("fieldName"===t)for(var n=0;n<r.length;n++)i===n&&(r[i].name=a,r[i].leaderFlag=0==i?"Y":"N",this.setData({players:r}));else if("teamName"===t){var s=a;if(""==s)return void wx.showToast({title:"团队名称不能为空",icon:"none",duration:2e3});var d=this.data.item;d.name=s,this.setData({item:d})}else if("shortTitle"===t){var u=a,o=this.data.item;o.shortTitle=u,this.setData({shortTitle:o})}else if("fieldOld"===t)for(var m=0;m<r.length;m++)i===m&&(r[i].old=a,this.setData({players:r}));else if("photoUrl"===t)this.uploader(i);else if("fieldUnit"===t)for(var h=0;h<r.length;h++)i===h&&(r[i].unit=a,this.setData({players:r}));else if("fieldMobile"===t)for(var p=0;p<r.length;p++)i===p&&(r[i].mobile=a,this.setData({players:r}));else if("fieldIdcard"===t){for(var f=0;f<r.length;f++)if(i===f){if(r[i].idcard=a,l(a,0)){var c=l(a,1),g=l(a,2),y=l(a,3);r[i].birthday=c,r[i].sex=g,r[i].old=y}this.setData({players:r})}}else if("fieldMemo1"===t)for(var v=0;v<r.length;v++)i===v&&(r[i].memo1=a,this.setData({players:r}));else if("fieldMemo2"===t)for(var I=0;I<r.length;I++)i===I&&(r[i].memo2=a,this.setData({players:r}));else if("fieldMemo3"===t)for(var x=0;x<r.length;x++)i===x&&(r[i].memo3=a,this.setData({players:r}));else if("fieldMemo4"===t)for(var D=0;D<r.length;D++)i===D&&(r[i].memo4=a,this.setData({players:r}));else if("fieldMemo5"===t)for(var T=0;T<r.length;T++)i===T&&(r[i].memo5=a,this.setData({players:r}));else if("fieldMemo6"===t)for(var b=0;b<r.length;b++)i===b&&(r[i].memo6=a,this.setData({players:r}));else if("fieldMemo7"===t)for(var N=0;N<r.length;N++)i===N&&(r[i].memo7=a,this.setData({players:r}));else if("fieldMemo8"===t)for(var M=0;M<r.length;M++)i===M&&(r[i].memo8=a,this.setData({players:r}));else if("fieldMemo9"===t)for(var U=0;U<r.length;U++)i===U&&(r[i].memo9=a,this.setData({players:r}));else if("fieldMemo10"===t)for(var k=0;k<r.length;k++)i===k&&(r[i].memo10=a,this.setData({players:r}));else if("fieldLevel"===t)for(var F=0;F<r.length;F++)i===F&&(r[i].level=a,this.setData({players:r}));"shortTitle"!==t&&"teamName"!==t&&(r[i].tournamentId=this.data.itemInfo.tournamentId,r[i].itemId=this.data.itemInfo.id)},radioChange:function(e){var t=e.currentTarget.dataset,a=t.index,l=t.captain,i=this.data.players;if(l)i[0].sex=e.detail.value,this.setData({players:i});else for(var r=0;r<i.length;r++)a===r&&(i[a].sex=e.detail.value,this.setData({players:i}))},bindTimeChange:function(e){var t=this.data.players;t[e.currentTarget.dataset.index].birthday=e.detail.value,this.setData({players:t})},uploadTeamInfo:function(e){this.data.itemInfo.name,this.data.title;if("TEAM"===this.data.itemType)return i("暂不支持团体赛选手上传"),!1;"{}"===JSON.stringify(this.data.items)?this.data.item:this.data.items;for(var l=[],r=this.data.arrName,n=this.data.arrName2,s=this.data.arrUnit,d=this.data.arrUnit2,u=this.data.arrTel,o=this.data.arrTel2,m=this.data.arrIdcard,h=this.data.arrIdcard2,p=0;p<r.length;p++){var f={},c=r[p],g=s[p],y=[];if(""==c)return i("第"+(p+1)+"名选手姓名不能为空"),!1;var v={};if(v.name=r[p],v.mobile=u[p],v.idcard=m[p],v.unit=s[p],y.push(v),"D"==this.data.type){if(""==n[p])return i("第"+(p+1)+"支队伍选手二姓名不能为空"),!1;c=c+"/"+n[p],""==g?g=d[p]:g!=d[p]&&(g=g+(""==d[p])?"":"/"+d[p]);var I={};I.name=n[p],I.mobile=o[p],I.idcard=h[p],I.unit=d[p],y.push(I)}f.name=c,f.shortTitle=c,f.unit=g,f.players=y,l.push(f)}a.post(t.globalData.url+"xqwl-competition/api/itemInfo/saveBatch",{entity:l,itemId:this.data.itemId,tournamentId:this.data.tournamentId},(function(e){console.log(e),200==e.data.code?wx.navigateBack({delta:1}):i(e.data.msg)}))},onLoad:function(e){var t=e.title,a=wx.getStorageSync("openId"),l=e.tournamentId,i=e.itemId,r=e.itemInfo,n=e.setsType,s=e.itemType;if(e.itemInfo){r=JSON.parse(e.itemInfo),this.setData({itemInfo:r,tournamentId:l,itemId:i,openId:a,setsType:n,itemType:s});var d=[];if(console.log("that.data.itemType = "+this.data.itemType),console.log("INDIVIDUAL"===this.data.itemType),"INDIVIDUAL"===this.data.itemType)if("null"===this.data.setsType||"S"===this.data.setsType.substring(0,1))this.setData({type:"S"}),d.push({birthday:null,catId:null,createBy:null,createDate:null,delFlag:"",id:"",idcard:"",itemId:"",leaderFlag:"",level:null,memo1:null,memo2:null,memo3:null,memo4:null,memo5:null,memo6:null,memo7:null,memo8:null,memo9:null,memo10:null,mobile:"",name:"",old:"",photoUrl:null,remarks:null,sex:"",teamId:"",teamOrderNumber:null,tournamentId:"",unit:"",updateBy:null,updateDate:""});else{this.setData({type:"D"});for(var u=0;u<2;u++)d.push({birthday:null,catId:null,createBy:null,createDate:null,delFlag:"",id:"",idcard:"",itemId:"",leaderFlag:"",level:null,memo1:null,memo2:null,memo3:null,memo4:null,memo5:null,memo6:null,memo7:null,memo8:null,memo9:null,memo10:null,mobile:"",name:"",old:"",photoUrl:null,remarks:null,sex:"",teamId:"",teamOrderNumber:null,tournamentId:"",unit:"",updateBy:null})}else{this.setData({type:"TEAM"});for(var o=0;o<2;o++)d.push({birthday:null,catId:null,createBy:null,createDate:null,delFlag:"",id:"",idcard:"",itemId:"",leaderFlag:"",level:null,memo1:null,memo2:null,memo3:null,memo4:null,memo5:null,memo6:null,memo7:null,memo8:null,memo9:null,memo10:null,mobile:"",name:"",old:"",photoUrl:null,remarks:null,sex:"",teamId:"",teamOrderNumber:null,tournamentId:"",unit:"",updateBy:null})}this.setData({players:d,item:{createBy:null,createDate:"",delFlag:"0",eliminationPosition:"",groupPosition:"",groupRanking:"",groupTitle:"",id:"",isSeeded:null,itemId:"",itemName:"",itemRank:null,luckyloserPosition:null,name:"",orderNumber:null,playerMaxNo:"",players:[],position:null,regApplyId:null,remarks:null,rubberGroupPosition:null,rubberGroupRanking:null,rubberGroupTitle:null,seedNumber:null,status:null,swissRanking:"",teamState:"",teamType:"",tournamentId:"",tournamentName:"",unit:"",updateBy:null,updateDate:"",url:[]}})}this.setData({title:t})},dele:function(e){var t=this.data.players,a=parseInt(e.currentTarget.dataset.index);t[a].delFlag=1;var l=t.splice(a,1),i=this.data.dele;i=i.concat(l),this.setData({players:t,dele:i})},tianjia:function(e){var t=this.data.players;t.push(t[0]);var a=JSON.parse(JSON.stringify(t[t.length-1]));a.name="",a.id="",a.old="",a.photoUrl="",a.sex="",a.unit="",a.teamOrderNumber="",a.remarks="",a.mobile="",a.idcard="",a.birthday="",t[t.length-1]=a,this.setData({players:t})},unlockItem:function(e){this.setData({selectId:e.currentTarget.dataset.id})},touchMove:function(t){var a=this.data,l=a.boxWeight,i=a.height,r=a.layerItem,n=a.col,s=Math.trunc(l/n);if("touch"===t.detail.source){var d=e(r),u=t.currentTarget.dataset.id,o=2*t.detail.x+s/n,m=2*t.detail.y+i/n,h=0,p=0;r.forEach((function(e){e.id===u&&(p=e.index)}));for(var f=0;f<d.length+1;f++){var c=f%n*(l/n),g=l/n*(f%n+1),y=Math.trunc(f/n)*i,v=Math.trunc(f/n+1)*i;o>c&&o<g&&m>y&&m<v&&(h=f)}h>=d.length-1&&(h=d.length-1),p!=h&&(d.forEach((function(e,t){e.id!=u?(p>h&&e.index>=h&&e.index<p&&(e.index=e.index+1),p<h&&e.index>p&&e.index<=h&&(e.index=e.index-1)):e.index=h})),d.forEach((function(e,t){e.x=e.index%n*(l/n),e.y=Math.trunc(e.index/n)*i})),this.setData({layerItem:d,key:h,index:p}))}},touchend:function(e){var t=this.data.layerItem;this.setData({healthItem:t})},onShow:function(){var e=this.data,t=e.arr,a=e.height,l=e.boxWeight,i=e.col,r=e.boxHeight;t.forEach((function(e,t){e.x=t%i*Math.trunc(l/i),e.y=Math.trunc(t/i)*a,e.index=t})),r=Math.trunc(t.length%i)?(Math.trunc(t.length/i)+1)*a:Math.trunc(t.length/i)*a,this.setData({healthItem:t,layerItem:t,boxHeight:r})}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/addTeamBatch/addTeamBatch.js'});require("MyMatch/pages/addTeamBatch/addTeamBatch.js");$gwx6_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_25 || [];
function gz$gwx6_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'foot-wrap'])
Z([[2,'!='],[[7],[3,'type']],[1,'0']])
Z([3,'checkboxChange'])
Z([3,'weui-cell__hd weui-check__hd_in-checkbox'])
Z([[2,'!'],[[7],[3,'checked']]])
Z([[7],[3,'checked']])
Z(z[1])
Z([[2,'=='],[[7],[3,'type']],[1,'0']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_25=true;
var x=['./MyMatch/pages/agreement/agreement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_25_1()
var bMJ=_n('view')
_rz(z,bMJ,'class',0,e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,1,e,s,gg)){oNJ.wxVkey=1
var fQJ=_n('checkbox-group')
_rz(z,fQJ,'bindchange',2,e,s,gg)
var cRJ=_n('view')
_rz(z,cRJ,'class',3,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,4,e,s,gg)){hSJ.wxVkey=1
}
var oTJ=_v()
_(cRJ,oTJ)
if(_oz(z,5,e,s,gg)){oTJ.wxVkey=1
}
hSJ.wxXCkey=1
oTJ.wxXCkey=1
_(fQJ,cRJ)
_(oNJ,fQJ)
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,6,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(bMJ,oPJ)
if(_oz(z,7,e,s,gg)){oPJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
_(r,bMJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/agreement/agreement.wxml'] = [$gwx6_XC_25, './MyMatch/pages/agreement/agreement.wxml'];else __wxAppCode__['MyMatch/pages/agreement/agreement.wxml'] = $gwx6_XC_25( './MyMatch/pages/agreement/agreement.wxml' );
	;__wxRoute = "MyMatch/pages/agreement/agreement";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/agreement/agreement.js";define("MyMatch/pages/agreement/agreement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util");Page({data:{agreementText:"",msg:"已阅读，并同意协议内容",value:0,partnerId:"",checked:!1},checkboxChange:function(e){var t=this.data.checked,a=e.detail.value,n=this.data.value;console.log(a),t=!t,this.setData({value:n,checked:t})},next:function(e){this.data.checked?wx.navigateTo({url:"/MyMatch/pages/customerMemberInfo/customerMemberInfo?type=register&partnerId="+this.data.partnerId+"&clubName="+this.data.clubName}):wx.showModal({title:"提示",content:"请勾选同意协议内容",showCancel:!1,success:function(e){e.confirm||e.cancel}})},close:function(e){wx.navigateBack({})},onLoad:function(a){var n=this,o=a.partnerId,c=a.clubName;t.requestGet(e.globalData.url+"xqwl-competition/api/tourpartnerinfo/getTourPartnerById",{id:o},(function(e){console.log(e);var t=e.data.data;n.setData({partnerId:o,clubName:c,agreementText:t.memberAgreement})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/agreement/agreement.js'});require("MyMatch/pages/agreement/agreement.js");$gwx6_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_26 || [];
function gz$gwx6_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!='],[[7],[3,'lstItemInfo']],[1,'null']])
Z([[2,'||'],[[2,'!='],[[7],[3,'list']],[1,'']],[[7],[3,'isLoading']]])
Z([[7],[3,'list']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'certificateUrl']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'itemRank']],[1,999]])
Z([[7],[3,'showBtrue']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_26=true;
var x=['./MyMatch/pages/certificate/certificate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_26_1()
var lWJ=_n('view')
_rz(z,lWJ,'class',0,e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,1,e,s,gg)){aXJ.wxVkey=1
}
var tYJ=_v()
_(lWJ,tYJ)
if(_oz(z,2,e,s,gg)){tYJ.wxVkey=1
var eZJ=_v()
_(tYJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_v()
_(o4J,c6J)
if(_oz(z,5,x3J,o2J,gg)){c6J.wxVkey=1
var h7J=_v()
_(c6J,h7J)
if(_oz(z,6,x3J,o2J,gg)){h7J.wxVkey=1
}
h7J.wxXCkey=1
}
c6J.wxXCkey=1
return o4J
}
eZJ.wxXCkey=2
_2z(z,3,b1J,e,s,gg,eZJ,'item','index','id')
}
else{tYJ.wxVkey=2
}
aXJ.wxXCkey=1
tYJ.wxXCkey=1
_(r,lWJ)
var oVJ=_v()
_(r,oVJ)
if(_oz(z,7,e,s,gg)){oVJ.wxVkey=1
}
oVJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/certificate/certificate.wxml'] = [$gwx6_XC_26, './MyMatch/pages/certificate/certificate.wxml'];else __wxAppCode__['MyMatch/pages/certificate/certificate.wxml'] = $gwx6_XC_26( './MyMatch/pages/certificate/certificate.wxml' );
	;__wxRoute = "MyMatch/pages/certificate/certificate";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/certificate/certificate.js";define("MyMatch/pages/certificate/certificate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{matchId:"",historyid:"",lstItemInfo:[],ssprice:"",click:"",list:[],cart_list:[],tagsUser:"",openId:"",carts_list:[],hasMoreData:!0,current:1,currents:"",total:"",getPermissions:"",isHis:"",isBack:!1,showBtrue:!1,isLoading:!0},clicks:function(t){if(this.data.id===t.target.dataset.id)return!1;this.setData({id:t.target.dataset.id,index:t.target.dataset.index}),this.getList(t.target.dataset.id)},addCart:function(e){var s=this,o=e.currentTarget.dataset.item,i=e.currentTarget.dataset.index,n=this.data.list;a.post(t.globalData.url+"xqwl-integral/api/touralbumdownload/save",{downloadOpenid:s.data.openId,name:"name",albumItemId:o.id,tournamentId:s.data.matchId||s.data.historyid},(function(t){200==t.data.code?(n[i].checked=!1,s.setData({list:n}),s.getCartList(1)):400==t.data.code&&"已存在"===t.data.msg&&wx.showModal({title:"已购买",confirmColor:"#2AB08B"})})),wx.setStorageSync("titleName",this.data.cart_list)},onLoad:function(a){var e;wx.getStorageSync("openId");this.setData({tournamentId:a.id,isHis:a.isHis}),this.getList(""),e=this,wx.login({success:function(a){a.code?wx.request({url:t.globalData.url+"xqwl-competition/api/getOpenId",method:"get",data:{code:a.code},header:{"content-type":"application/json"},success:function(a){wx.setStorageSync("openId",a.data.openid),t.globalData.openid=a.data.openid,e.setData({openId:a.data.openid})}}):console.log("登陆失败")}})},onShow:function(t){},cart:function(t){this.setData({isBack:!0,currents:this.data.currents||this.data.current-1})},getList:function(e){var s=this;a.requestGet(t.globalData.url+"xqwl-competition/api/itemInfo/resultsBulletin",{tournamentId:s.data.tournamentId,itemId:e,isHis:s.data.isHis},(function(t){""==e&&s.setData({id:t.data.data.itemInfoList[0].id}),s.setData({lstItemInfo:t.data.data.itemInfoList,list:t.data.data.teamInfoDTO})}))},getCartList:function(e){var s=this;a.requestGet(t.globalData.url+"xqwl-integral/api/touralbumdownload/list",{downloadOpenid:s.data.openId,name:"name",tournamentId:s.data.matchId||s.data.historyid,current:e,size:100},(function(t){s.setData({total:t.data.data.total})}))},imgYu:function(t){var a=t.currentTarget.dataset.src,e=[t.currentTarget.dataset.src];wx.previewImage({current:a,urls:e})},down:function(t){wx.showLoading?wx.showLoading({title:"正在下载...",mask:!0}):wx.showToast({title:"正在下载...",mask:!0,icon:"loading"}),wx.getImageInfo({src:t.currentTarget.dataset.src,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.path,success:function(t){wx.showToast({title:"已保存到相册",icon:"success",duration:3e3})},fail:function(t){"saveImageToPhotosAlbum:fail:auth denied"!==t.errMsg&&"saveImageToPhotosAlbum:fail auth deny"!==t.errMsg&&"saveImageToPhotosAlbum:fail authorize no response"!==t.errMsg||wx.showModal({title:"提示",content:"需要您授权保存相册",showCancel:!1,success:function(t){wx.openSetting({success:function(t){t.authSetting["scope.writePhotosAlbum"]?wx.showModal({title:"获取权限成功，给出再次点击图片保存到相册的提示。",duration:3e3}):wx.showToast({title:"获取权限失败，给出不给权限就无法正常使用的提示",icon:"none",duration:3e3})}})}})}})},complete:function(t){wx.hideLoading?wx.hideLoading():wx.hideToast()}})},onReachBottom:function(){},shouquan:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userInfo"]&&(null==a.authSetting["scope.userLocation"]||a.authSetting["scope.userLocation"])||t.setData({showBtrue:!0})}})},bindGetUserInfo:function(t){this.setData({userInfo:t.detail.userInfo}),t.detail.userInfo&&(this.setData({showBtrue:!1}),this.onShow())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/certificate/certificate.js'});require("MyMatch/pages/certificate/certificate.js");$gwx6_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_27 || [];
function gz$gwx6_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[7],[3,'isAdmin']],[1,0]],[[2,'!='],[[7],[3,'isHis']],[1,'Y']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_27=true;
var x=['./MyMatch/pages/checkin/checkin.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_27_1()
var c9J=_v()
_(r,c9J)
if(_oz(z,0,e,s,gg)){c9J.wxVkey=1
}
c9J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/checkin/checkin.wxml'] = [$gwx6_XC_27, './MyMatch/pages/checkin/checkin.wxml'];else __wxAppCode__['MyMatch/pages/checkin/checkin.wxml'] = $gwx6_XC_27( './MyMatch/pages/checkin/checkin.wxml' );
	;__wxRoute = "MyMatch/pages/checkin/checkin";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/checkin/checkin.js";define("MyMatch/pages/checkin/checkin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=getApp(),a=require("../../../utils/util");Page({data:{swiperImgs:[]},getBanner:function(){var t=this;a.requestGet(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/list",{tournamentId:t.data.tournamentId,itemId:t.data.itemId},(function(e){var a=e.data.data.records,n=0;if(a)for(var o=0;o<a.length;o++)a[o].orderNumber&&a[o].orderNumber>n&&(n=a[o].orderNumber);t.setData({swiperImgs:a,bannerUrlNum:n})}))},onLoad:function(t){var n=this,o=t.tournamentId,i=t.itemId;this.setData({tournamentId:o,itemId:i}),a.requestGet(e.globalData.url+"xqwl-competition/api/tournamentInfo/detail",{id:o},(function(t){var o="N";"Y"==t.data.isHis?o="Y":a.requestGet(e.globalData.url+"xqwl-competition/api/permissionlog/getPermissionLogCount",{applicationType:"TOURNAMENT",tournamentId:n.data.tournamentId},(function(t){n.setData({isAdmin:t.data})}));var i=t.data.data;n.setData({tournamentInfo:i,isHis:o})})),this.getBanner()},upLoadPic:function(n){n.currentTarget.dataset.index,n.currentTarget.dataset.id;var o=this;o.data.isAdmin>0?wx.chooseMedia({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:e.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentcheckin",filePath:n.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):(o.setData({bannerUrlNum:++o.data.bannerUrlNum}),a.post(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/submit",{imgUrl:t.data.link,name:o.data.tournamentInfo.name+"that.data.itemId签到表"+o.data.bannerUrlNum,tournamentId:o.data.tournamentId,itemId:o.data.itemId,orderNumber:o.data.bannerUrlNum},(function(t){o.getBanner()})))}})}}):wx.showToast({title:"您没有权限",icon:"none",duration:2e3})},previewImage:function(t){var e=t.currentTarget.dataset.linkurl,a=[{url:e}];wx.previewMedia({sources:a,url:e})},recommend:function(n){var o=this,i=n.currentTarget.dataset.id;o.data.SYSADMIN;wx.showActionSheet({alertText:"选择操作",itemList:["删除签到照片","更换签到照片"],success:function(n){var r=n.tapIndex;0==r?wx.showModal({content:"确定要删除当前签到照片吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&(console.log("用户点击删除"),a.requestGet(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/removeById",{id:i},(function(t){o.getBanner()})))}}):1==r&&wx.showModal({content:"确定要更换当前签到照片吗？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(n){n.confirm&&(console.log("用户点击重新上传"),wx.chooseMedia({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(n){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:e.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tournamentcheckin",filePath:n.tempFiles[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){400===(t=JSON.parse(t.data)).code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):a.post(e.globalData.url+"xqwl-integral/api/touritemcheckinimg/update",{picUrl:t.data.link,id:i},(function(t){o.getBanner()}))}})}}))}})}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/checkin/checkin.js'});require("MyMatch/pages/checkin/checkin.js");$gwx6_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_28 || [];
function gz$gwx6_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([[2,'!='],[[7],[3,'partnerId']],[1,'SUIMING']])
Z([[2,'!'],[[2,'=='],[[7],[3,'type']],[1,'select']]])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'EMBA']])
Z([3,'box'])
Z([[2,'=='],[[7],[3,'currentStep']],[1,1]])
Z([[2,'=='],[[7],[3,'type']],[1,'select']])
Z([[2,'||'],[[2,'=='],[[7],[3,'currentStep']],[1,2]],[[2,'=='],[[7],[3,'type']],[1,'view']]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'type']],[1,'select']],[[2,'!='],[[7],[3,'type']],[1,'view']]])
Z([[2,'!'],[[7],[3,'appendFlag']]])
Z([[2,'!'],[[7],[3,'graduateFlag']]])
Z(z[5])
Z(z[7])
Z([[2,'==='],[[6],[[7],[3,'Data']],[3,'fieldBirthday']],[1,'M']])
Z([[2,'!='],[[7],[3,'type']],[1,'select']])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'parentName']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'parentMobile']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'region']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'unit']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'wxAccount']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'email']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'hand']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'coachName']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'coachMobile']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'photoUrl']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'age']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'tennisLevel']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'clothSize']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'rulebean']],[3,'clubName']],[1,0]])
Z([3,'wran-box'])
Z(z[15])
Z(z[7])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'type']],[1,'select']],[[2,'!='],[[7],[3,'type']],[1,'view']]],[[2,'=='],[[7],[3,'currentStep']],[1,1]]])
Z([[2,'&&'],[[2,'!='],[[7],[3,'type']],[1,'select']],[[2,'=='],[[7],[3,'currentStep']],[1,2]]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_28=true;
var x=['./MyMatch/pages/customerMemberInfo/customerMemberInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_28_1()
var lAK=_v()
_(r,lAK)
if(_oz(z,0,e,s,gg)){lAK.wxVkey=1
}
var aBK=_v()
_(r,aBK)
if(_oz(z,1,e,s,gg)){aBK.wxVkey=1
var tCK=_n('view')
var eDK=_v()
_(tCK,eDK)
if(_oz(z,2,e,s,gg)){eDK.wxVkey=1
}
else{eDK.wxVkey=2
var xGK=_v()
_(eDK,xGK)
if(_oz(z,3,e,s,gg)){xGK.wxVkey=1
}
xGK.wxXCkey=1
}
var bEK=_v()
_(tCK,bEK)
if(_oz(z,4,e,s,gg)){bEK.wxVkey=1
var oHK=_n('view')
_rz(z,oHK,'class',5,e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,6,e,s,gg)){fIK.wxVkey=1
var hKK=_v()
_(fIK,hKK)
if(_oz(z,7,e,s,gg)){hKK.wxVkey=1
}
hKK.wxXCkey=1
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,8,e,s,gg)){cJK.wxVkey=1
var oLK=_v()
_(cJK,oLK)
if(_oz(z,9,e,s,gg)){oLK.wxVkey=1
}
var cMK=_v()
_(cJK,cMK)
if(_oz(z,10,e,s,gg)){cMK.wxVkey=1
var oNK=_v()
_(cMK,oNK)
if(_oz(z,11,e,s,gg)){oNK.wxVkey=1
}
oNK.wxXCkey=1
}
oLK.wxXCkey=1
cMK.wxXCkey=1
}
fIK.wxXCkey=1
cJK.wxXCkey=1
_(bEK,oHK)
}
else{bEK.wxVkey=2
var lOK=_n('view')
_rz(z,lOK,'class',12,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,13,e,s,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,14,e,s,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(lOK,eRK)
if(_oz(z,15,e,s,gg)){eRK.wxVkey=1
}
var bSK=_v()
_(lOK,bSK)
if(_oz(z,16,e,s,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(lOK,oTK)
if(_oz(z,17,e,s,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(lOK,xUK)
if(_oz(z,18,e,s,gg)){xUK.wxVkey=1
}
var oVK=_v()
_(lOK,oVK)
if(_oz(z,19,e,s,gg)){oVK.wxVkey=1
}
var fWK=_v()
_(lOK,fWK)
if(_oz(z,20,e,s,gg)){fWK.wxVkey=1
}
var cXK=_v()
_(lOK,cXK)
if(_oz(z,21,e,s,gg)){cXK.wxVkey=1
}
var hYK=_v()
_(lOK,hYK)
if(_oz(z,22,e,s,gg)){hYK.wxVkey=1
}
var oZK=_v()
_(lOK,oZK)
if(_oz(z,23,e,s,gg)){oZK.wxVkey=1
}
var c1K=_v()
_(lOK,c1K)
if(_oz(z,24,e,s,gg)){c1K.wxVkey=1
}
var o2K=_v()
_(lOK,o2K)
if(_oz(z,25,e,s,gg)){o2K.wxVkey=1
}
var l3K=_v()
_(lOK,l3K)
if(_oz(z,26,e,s,gg)){l3K.wxVkey=1
}
var a4K=_v()
_(lOK,a4K)
if(_oz(z,27,e,s,gg)){a4K.wxVkey=1
}
var t5K=_v()
_(lOK,t5K)
if(_oz(z,28,e,s,gg)){t5K.wxVkey=1
}
var e6K=_v()
_(lOK,e6K)
if(_oz(z,29,e,s,gg)){e6K.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
eRK.wxXCkey=1
bSK.wxXCkey=1
oTK.wxXCkey=1
xUK.wxXCkey=1
oVK.wxXCkey=1
fWK.wxXCkey=1
cXK.wxXCkey=1
hYK.wxXCkey=1
oZK.wxXCkey=1
c1K.wxXCkey=1
o2K.wxXCkey=1
l3K.wxXCkey=1
a4K.wxXCkey=1
t5K.wxXCkey=1
e6K.wxXCkey=1
_(bEK,lOK)
}
var b7K=_n('view')
_rz(z,b7K,'class',30,e,s,gg)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,31,e,s,gg)){o8K.wxVkey=1
}
var x9K=_v()
_(b7K,x9K)
if(_oz(z,32,e,s,gg)){x9K.wxVkey=1
}
o8K.wxXCkey=1
x9K.wxXCkey=1
_(tCK,b7K)
var oFK=_v()
_(tCK,oFK)
if(_oz(z,33,e,s,gg)){oFK.wxVkey=1
var o0K=_v()
_(oFK,o0K)
if(_oz(z,34,e,s,gg)){o0K.wxVkey=1
}
var fAL=_v()
_(oFK,fAL)
if(_oz(z,35,e,s,gg)){fAL.wxVkey=1
}
o0K.wxXCkey=1
fAL.wxXCkey=1
}
else{oFK.wxVkey=2
var cBL=_v()
_(oFK,cBL)
if(_oz(z,36,e,s,gg)){cBL.wxVkey=1
}
cBL.wxXCkey=1
}
eDK.wxXCkey=1
bEK.wxXCkey=1
oFK.wxXCkey=1
_(aBK,tCK)
}
lAK.wxXCkey=1
aBK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/customerMemberInfo/customerMemberInfo.wxml'] = [$gwx6_XC_28, './MyMatch/pages/customerMemberInfo/customerMemberInfo.wxml'];else __wxAppCode__['MyMatch/pages/customerMemberInfo/customerMemberInfo.wxml'] = $gwx6_XC_28( './MyMatch/pages/customerMemberInfo/customerMemberInfo.wxml' );
	;__wxRoute = "MyMatch/pages/customerMemberInfo/customerMemberInfo";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/customerMemberInfo/customerMemberInfo.js";define("MyMatch/pages/customerMemberInfo/customerMemberInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=require("../../../utils/util3"),n=require("../../../utils/util"),i=function(e,t){if(0==t){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==t)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==t)return e.length<18?"":parseInt(e.substr(16,1))%2==1?"M":"F";if(3==t){var a=new Date,n=a.getFullYear(),i=a.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<n&&i++,i}},r=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{name:"",region:["省"," 市"," 区"],address:"",contacts:"",phone:"",getCaptchaTitle:"获取验证码",sendFlag:!0,currentTime:60,currentItemId:0,currentStep:1,appendFlag:!1,graduateFlag:!1,step2Disable:!0,emba_index:0,embaList:[],username:"",memberInfo:{levelIndex:0},showBtrue:!1,sexArr:["保密","男","女"],levelArr:["请选择","1.0","1.5","2.0","2.5","3.0","3.5","4.0","4.5","5.0","5.5","6.0","7.0"],option2:["","2.0级别及以下","2.5级别","3.0级别","3.5级别","4.0级别及以上"],index2:0},onLoad:function(e){var a=this,i=e.partnerId,r=e.clubName,o=e.index,s=e.type,d=wx.getStorageSync("openId");a.setData({partnerId:i,clubName:r,index:o,type:s});var l="运动员注册";"select"==s?l="选择运动员":"view"==s&&(l="查看运动员"),wx.setNavigationBarTitle({title:l}),"view"!=s&&"select"!=s||n.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/findByVendorIdAndOpenId",{vendorId:i,wxOpenid:d},(function(e){console.log(e.data.data);var t=e.data.data,n=a.data.memberInfo,r=[];null!=t&&t.length>0?(console.log(t),n=t[0],r[0]=n.province,r[1]=n.city,r[2]=n.district):"select"==s&&wx.showModal({title:"提示",content:"您还未注册运动员，点击确认跳转到注册页面。",showCancel:!1,success:function(e){wx.redirectTo({url:"/MyMatch/pages/agreement/agreement?partnerId="+i+"&type=register"})}}),a.setData({lstMemberInfo:t,memberInfo:n,graduateFlag:!!n.diplomaUrl,region:r})})),"EMBA"==i&&n.requestGet(t.globalData.url+"/tp-base/api/dict/getDictList?code=embaList",{},(function(e){console.log(e.data.data);var t=e.data.data;a.setData({embaList:t})})),n.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/getCustomMemberRule?partnerId="+i,{},(function(e){var t=e.data.data;a.setData({rulebean:t})})),console.info(33333)},select:function(e){var t=e.currentTarget.dataset.item,a=getCurrentPages();a[a.length-2].setData({mydata:JSON.stringify(t),index1:this.data.index}),wx.navigateBack({delta:1})},itemTap:function(e){var t=e.currentTarget.dataset.index,a=this.data.memberInfo,n=[];if(this.data.currentItemId!=t){var i=this.data.lstMemberInfo;-1==t?(a={levelIndex:0},n=["省"," 市"," 区"]):(a=i[t],n[0]=a.province,n[1]=a.city,n[2]=a.district),this.setData({currentItemId:t,memberInfo:a,region:n})}},bindRegionChange:function(e){this.setData({region:e.detail.value})},address:function(e){var t=e.detail.value;this.setData({address:t})},contacts:function(e){var t=e.detail.value;this.setData({contacts:t})},phone:function(e){var t=e.detail.value;this.setData({phone:t})},username:function(e){var t=e.detail.value;this.setData({username:t})},password:function(e){var t=e.detail.value;this.setData({password:t})},getPhoneNumber:function(e){var a=this,i=wx.getSystemInfoSync().SDKVersion;n.compareVersion(i,"2.19.2")>=0?n.requestGet(t.globalData.url+"tp-base/api/getPhoneNumber",{code:e.detail.code},(function(e){console.log(e);var t=a.data.memberInfo,n=e.data.phone_info;n&&n.phoneNumber&&(t.mobile=n.phoneNumber,a.setData({memberInfo:t}))})):(wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),console.log(e.detail.code))},submit:function(){var e=this.data.memberInfo,a=this.data.partnerId,i=this.data.appendFlag,o=this.data.emba_index,s=this.data.rulebean;if(r(e.name,"请填写姓名")&&r(e.idNumber,"请填写身份证号")&&r(e.mobile,"请填写手机号")&&r(e.sex,"请选择性别")){if("EMBA"==a){if(!i){if(!r(e.idcardFrontpicUrl,"请上传身份证正面照片"))return;if(!r(e.idcardBackpicUrl,"请上传身份证背面照片"))return;if(!r(e.graduateSchool,"请选择学校"))return;if(0==o)return wx.showToast({title:"请选择学校",icon:"none",duration:1500}),!1;if(!r(e.graduateDate,"请选择EMBA毕业时间"))return;if(!r(e.embaRegtime,"请选择EMBA注册时间"))return;if(!e.diplomaUrl){if(!r(e.admissionLetterUrl,"请上传录取通知书照片"))return;if(!r(e.examinationResult,"请输入统考成绩"))return;if(!r(e.invoiceUrl,"请上传缴费发票照片"))return}}}else{if(!r(e.birthday,"请填写生日"))return;if(2==s.parentName&&!r(e.parentName,"请填写家长姓名"))return;if(2==s.parentMobile){if(!r(e.parentMobile,"请填写家长手机号"))return;if(!/^1[3456789]\d{9}$/.test(e.parentMobile)&&!/^\+.*$/.test(e.parentMobile))return wx.showToast({title:"请填写正确的家长手机号",icon:"none",duration:1500}),!1}if(2==s.region&&!r(e.province,"请选择城市"))return;if(2==s.unit&&!r(e.unit,"请输入学校/单位"))return;if(2==s.wxAccount&&!r(e.wxAccount,"请输入微信帐号"))return;if(2==s.email&&!r(e.email,"请输入email"))return;if(2==s.hand&&!r(e.hand,"请输入hand"))return;if(2==s.coachName&&!r(e.coachName,"请输入教练"))return;if(2==s.coachMobile&&!r(e.coachMobile,"请输入教练电话"))return;if(2==s.photoUrl&&!r(e.photoUrl,"请输入照片"))return;if(2==s.clothSize&&!r(e.clothSize,"请输入服装尺寸"))return;if(2==s.clubName&&!r(e.clubName,"请输入想加入的俱乐部名称"))return;if(2==s.age){if(!r(e.age,"请输入年龄"))return;if(!/^[0-9]*$/.test(e.age))return wx.showToast({title:"请填写正确的年龄",icon:"none",duration:1500}),!1}if(2==s.tennisLevel&&!r(e.tennisLevel,"请输入网球水平"))return}var d=wx.getStorageSync("openId"),l=wx.getStorageSync("unionid"),c=this;e.wxOpenid=d,e.wxUnionid=l,e.vendorId=c.data.partnerId,e.club=c.data.clubName,n.post(t.globalData.url+"tp-base/api/customermemberinfo/submit",e,(function(e){console.log(e),200==e.data.code?wx.showModal({content:"保存成功！",showCancel:!1,success:function(e){e.confirm&&wx.redirectTo({url:"/pages/partnerHomepage/partnerHomepage?id="+c.data.partnerId})}}):wx.showModal({content:e.data.msg,showCancel:!1,success:function(e){e.confirm}})}),(function(e){console.error("加载失败"+e.errMsg)}),"正在加载...",!1)}},sq:function(){var e=this;wx.login({success:function(n){var i=n.code;wx.getUserInfo({success:function(n){e.userInfo=n.userInfo;var r=n.iv,o=n.encryptedData,s={code:i,avatarUrl:n.userInfo.avatarUrl,nickName:n.userInfo.nickName,gender:n.userInfo.gender,province:n.userInfo.province,city:n.userInfo.city};wx.request({url:t.globalData.url+"tp-base/api/login",method:"post",data:s,header:{"content-type":"application/json"},success:function(e){wx.setStorageSync("unionid",e.data.user.wxUnionid),t.globalData.openid=e.data.openid,wx.setStorageSync("openId",e.data.openid),t.globalData.sessionkey=e.data.session_key,t.updateUserInfo(e,r,o);var n=new Object;n.openid=t.globalData.openid,n.iv=r,n.encryptedData=o,n.skey=e.data.session_key,n.app_id="wxff6b5eac6012d685",a.getUserInfo((function(e){e.memberInfo&&a.request({url:"entry/wxapp/auth_member",data:{uid:e.memberInfo.uid,wxInfo:e.wxInfo,sessionid:e.sessionid},success:function(e){wx.setStorageSync("userObj",e.data.data)}})}))}})}})}})},inputValue:function(e){console.log(e);var t=e.currentTarget.id,a=e.detail.value,n=this.data.memberInfo;if("fieldName"===t)n.name=a;else if("fieldIdcard"===t){if(n.idNumber=a,i(a,0)){var r=i(a,1),o=i(a,2),s=i(a,3);n.birthday=r,n.sex=o,n.old=s}}else"fieldSex"===t?n.sex=a:"fieldBirthday"===t?n.birthday=a:"fieldMobile"===t?n.mobile=a:"fieldCaptcha"===t?n.captcha=a:"fieldWxAccount"===t?n.wxAccount=a:"fieldEmail"===t?n.email=a:"fieldHand"===t?n.hand=a:"fieldRegion"===t?(n.province=a[0],n.city=a[1],n.district=a[2],this.setData({region:e.detail.value})):"fieldUnit"===t?n.unit=a:"fieldLevel"===t?(n.levelIndex=a,n.level=this.data.levelArr[a]):"fieldAddress"===t?n.address=a:"fieldParentName"===t?n.parentName=a:"fieldParentMobile"===t?n.parentMobile=a:"fieldCoachName"===t?n.coachName=a:"fieldCoachMobile"===t?n.coachMobile=a:"photoUrl"===t?this.uploader("photoUrl"):"idcardFrontpicUrl"===t?this.uploader("idcardFrontpicUrl"):"idcardBackpicUrl"===t?this.uploader("idcardBackpicUrl"):"fieldGraduateSchool"===t?n.graduateSchool=a:"fieldExaminationResult"===t?n.examinationResult=a:"fieldGraduateDate"===t?n.graduateDate=a:"fieldEmbaRegtime"===t?n.embaRegtime=a:"diplomaUrl"===t?this.uploader("diplomaUrl"):"admissionLetterUrl"===t?this.uploader("admissionLetterUrl"):"invoiceUrl"===t?this.uploader("invoiceUrl"):"fieldAge"==t?n.age=a:"fieldclothSize"==t?n.clothSize=a:"fieldclubName"==t?n.clubName=a:"fieldtennisLevel"==t&&(n.tennisLevel=a,n.tennisLevelStr=this.data.option2[a],console.info(n),this.setData({memberInfo:n,index2:a}));var d=!0;"EMBA"==this.data.partnerId&&n.name&&n.idNumber&&n.mobile&&/^1[3456789]\d{9}$/.test(n.mobile)&&(d=!1),this.setData({memberInfo:n,step2Disable:d})},tennisLevelcancel2:function(e){var t=this.data.memberInfo;t.tennisLevel="",t.tennisLevelStr="",this.setData({memberInfo:t})},bindPickerChangeEmba:function(e){var t=e.detail.value,a=this.data.memberInfo,n=this.data.embaList;a.graduateSchool=n[t].dictValue,this.setData({emba_index:t,memberInfo:a})},gotoStep2:function(){var e=this,a=this.data.memberInfo,i=!1;a.vendorId=this.data.partnerId,n.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/getOne",a,(function(t){if(console.log("gotoStep2",t),"200"==t.data.code){t.data.data.id&&(console.log("已经注册，更新openid"),a=t.data.data,i=!0);var n=wx.getStorageSync("openId"),r=wx.getStorageSync("unionid");a.wxOpenid=n,a.wxUnionid=r,e.setData({memberInfo:a,currentStep:2,appendFlag:i})}else wx.showToast({title:"查询失败："+t.data.msg,icon:"none",duration:1500})}))},getCaptcha:function(){var e=this,a=e.data.memberInfo,i=a.mobile;return""==i?(wx.showToast({title:"请填写手机号",icon:"none",duration:1500}),!1):/^1[3456789]\d{9}$/.test(i)?void n.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/sendValidate?phone="+i,{},(function(t){console.log(t),"200"==t.data.code?(a.smsId=t.data.data.id,e.setData({memberInfo:a,sendFlag:!1}),e.timer()):wx.showToast({title:"获取验证码失败："+t.data.msg,icon:"none",duration:1500})})):(wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1)},timer:function(){var e,t=this,a=t.data.currentTime;t.setData({time:a+"秒",disabled:!0}),e=setInterval((function(){t.setData({time:a-1+" 秒"}),--a<=0&&(clearInterval(e),t.setData({getCaptchaTitle:"重新获取",currentTime:60,sendFlag:!0}))}),1e3)},uploader:function(a){var n=this,i=this.data.memberInfo;wx.chooseImage({count:1,sizeType:["original"],sourceType:["album","camera"],success:function(r){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var o=0;o<r.tempFiles.length;o++)if(r.tempFiles[o].size>25e6)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;wx.uploadFile({url:t.globalData.url+"blade-resource/oss/endpoint/check-put-file",filePath:r.tempFilePaths[0],name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){400===(e=JSON.parse(e.data)).code?wx.showToast({title:e.msg,icon:"none",duration:2e3}):("photoUrl"==a?i.photoUrl=e.data.link:"picIdcardFrontUrl"==a?i.picIdcardFrontUrl=e.data.link:(i[a]=e.data.link,console.log("memberInfo[picId] = ",i[a])),n.setData({memberInfo:i,graduateFlag:!!i.diplomaUrl}))}})}})},contact:function(e){e.currentTarget.dataset.type;if(wx.openCustomerServiceChat){wx.openCustomerServiceChat({extInfo:{url:"https://work.weixin.qq.com/kfid/kfc31efc7be57e572de"},corpId:"ww4bc840813b321e15",success:function(e){}})}else wx.showModal({title:"提示",content:"当前微信版本过低，请升级到最新微信版本后重试。或者联系业务客服"})},onShow:function(){var e=this;wx.getSetting({success:function(t){t.authSetting["scope.userInfo"]?(e.setData({showBtrue:!1}),e.sq()):e.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/customerMemberInfo/customerMemberInfo.js'});require("MyMatch/pages/customerMemberInfo/customerMemberInfo.js");