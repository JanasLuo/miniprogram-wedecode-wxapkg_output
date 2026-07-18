var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog',{"component":true,"usingComponents":{"skin-a":"./skin1/jdc-hotGoodsDialog"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup',{"component":true,"usingComponents":{"skin_3054":"./skin_3054/index","skin_3056":"./skin_3056/index","skin_3058":"./skin_3058/index","skin_3190":"./skin_3190/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog',{"component":true,"usingComponents":{"skin-a":"./skin1/jdc-retainDialog"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-super-turn-sku/index',{"component":true,"usingComponents":{"custom-wrapper":"../../../glb/taro3/custom-wrapper","comp":"../../../glb/taro3/comp"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index',{"component":true,"usingComponents":{"custom-wrapper":"../../../../../glb/taro3/custom-wrapper","couponDialog":"../../../../../glb/components/jdc-hotpacket/compontent/couponDialog/index","redPacketSkuDialog":"../../../../../glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index","comp":"../../../../../glb/taro3/comp"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-super-turn-table/index',{"component":true,"usingComponents":{"ruleDialog":"/pages/marketing/glb/components/jdc-hotpacket/compontent/ruleDialog/index","inner":"./components/inner/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/jdc-superfission',{"component":true,"usingComponents":{"skin-a":"./skin1/jdc-superfission"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index',{"component":true,"usingComponents":{"textformat":"../textFormat/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission',{"component":true,"usingComponents":{"win-list":"./components/winList/index","coupons":"./components/coupons/index","textformat":"./components/textFormat/index","members":"./components/members/index","guideMember":"./components/guideMember/index","task":"./components/task/index","createGroup":"./components/createGroup/index","directDoSuccess":"./components/successModal/index","scanTaskTip":"./components/scanTaskTip/index","failModal":"./components/failModal/index"}});__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index",["pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index",["pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index",["pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index",["pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-super-turn-sku/index",["pages/marketing/glb/taro3/base"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index",["pages/marketing/glb/taro3/base"]);__wxCodeSpace__.addTemplateDependencies("pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission",["common/toast/toast","pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72 || [];
function gz$gwx72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_1)return __WXML_GLOBAL__.ops_cached.$gwx72_1
__WXML_GLOBAL__.ops_cached.$gwx72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_1);return __WXML_GLOBAL__.ops_cached.$gwx72_1
}
function gz$gwx72_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_2)return __WXML_GLOBAL__.ops_cached.$gwx72_2
__WXML_GLOBAL__.ops_cached.$gwx72_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_2);return __WXML_GLOBAL__.ops_cached.$gwx72_2
}
function gz$gwx72_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_3)return __WXML_GLOBAL__.ops_cached.$gwx72_3
__WXML_GLOBAL__.ops_cached.$gwx72_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_3);return __WXML_GLOBAL__.ops_cached.$gwx72_3
}
function gz$gwx72_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_4)return __WXML_GLOBAL__.ops_cached.$gwx72_4
__WXML_GLOBAL__.ops_cached.$gwx72_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_4);return __WXML_GLOBAL__.ops_cached.$gwx72_4
}
function gz$gwx72_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_5)return __WXML_GLOBAL__.ops_cached.$gwx72_5
__WXML_GLOBAL__.ops_cached.$gwx72_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'newFloorTemplate'])
Z([3,'new-super-fission-floor'])
Z([[2,'!'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'||'],[[7],[3,'restrictLabelCreate']],[[7],[3,'restrictSameArea']]],[[2,'=='],[[7],[3,'showBlock']],[1,1]]],[[2,'&&'],[[7],[3,'restrictLabelJoin']],[[2,'=='],[[7],[3,'showBlock']],[1,6]]]],[[2,'=='],[[7],[3,'showBlock']],[1,2]]],[[2,'=='],[[7],[3,'showBlock']],[1,7]]],[[2,'=='],[[6],[[7],[3,'info']],[3,'prizeRemain']],[1,0]]]])
Z([[7],[3,'shortFloorType']])
Z([[2,'!='],[[6],[[7],[3,'shortFloorPrizeConfig']],[3,'prizeType']],[1,3]])
Z([3,'new-super-fission_middle'])
Z([3,'new-super-fission_desc'])
Z([[2,'=='],[[7],[3,'showBlock']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showBlock']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'basicGroupInfo']],[3,'groupStatus']],[1,1]]])
Z([3,'new-super-fission_text'])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'shortFloorPrizeConfig']],[3,'prizeType']],[1,3]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'showBlock']],[1,3]],[[2,'=='],[[7],[3,'showBlock']],[1,4]]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'basicGroupInfo']],[3,'groupStatus']],[1,2]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showBlock']],[1,4]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'basicGroupInfo']],[3,'groupStatus']],[1,4]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showBlock']],[1,4]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'basicGroupInfo']],[3,'groupStatus']],[1,3]]])
Z(z[9])
Z(z[4])
Z(z[11])
Z([3,'new-super-fission_progress'])
Z([[2,'!='],[[7],[3,'showBlock']],[1,1]])
Z([[6],[[7],[3,'member']],[3,'member']])
Z([3,'index'])
Z([3,'new-super-fission_item'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'headImage']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'masterTag']],[1,1]])
Z(z[7])
Z(z[9])
Z(z[4])
Z(z[11])
Z([3,'new-super-fission_right'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'showBlock']],[1,3]],[[6],[[7],[3,'info']],[3,'basicGroupInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'basicGroupInfo']],[3,'groupStatus']],[1,1]]])
Z([[7],[3,'shortMasterBtnShow']])
Z([3,'clickCreateGroup'])
Z([3,'showBrowserAgainModal'])
Z([3,'toShowTaskSuccessModal'])
Z([3,'toCreateGroup'])
Z([[7],[3,'createGroupInfo']])
Z([[7],[3,'list']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
Z([1,0])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'showBlock']],[1,1]],[[6],[[7],[3,'info']],[3,'basicGroupInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'basicGroupInfo']],[3,'groupStatus']],[1,1]]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'shortFloorPrizeConfig']],[3,'prizeType']],[1,3]],[[2,'!'],[[2,'||'],[[2,'||'],[[7],[3,'shortGuestText']],[[7],[3,'shortGuestPrizeFail']]],[[7],[3,'shortGuestGiveFail']]]]])
Z(z[5])
Z([[2,'||'],[[2,'||'],[[7],[3,'shortGuestPrizeFail']],[[7],[3,'shortGuestText']]],[[7],[3,'shortGuestGiveFail']]])
Z(z[6])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'joinResult']],[3,'subCode']],[1,0]],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'info']],[3,'groupInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupStatus']],[1,4]]]]])
Z(z[9])
Z(z[4])
Z(z[11])
Z([[7],[3,'shortGuestBtnShow']])
Z(z[9])
Z(z[4])
Z(z[11])
Z([[2,'&&'],[[2,'!'],[[7],[3,'shortGuestBtnShow']]],[[2,'!'],[[2,'||'],[[2,'||'],[[7],[3,'shortGuestPrizeFail']],[[7],[3,'shortGuestText']]],[[7],[3,'shortGuestGiveFail']]]]])
Z(z[9])
Z(z[4])
Z(z[11])
Z(z[51])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
})(__WXML_GLOBAL__.ops_cached.$gwx72_5);return __WXML_GLOBAL__.ops_cached.$gwx72_5
}
__WXML_GLOBAL__.ops_set.$gwx72=z;
__WXML_GLOBAL__.ops_init.$gwx72=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index.wxml','./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index.wxml','./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index.wxml','./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index.wxml','./pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate.wxml'];d_[x[0]]={}
d_[x[0]]["componentSkeleton"]=function(e,s,r,gg){
var z=gz$gwx72_1()
var b=x[0]+':componentSkeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index.wxml"],"",1)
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
var z=gz$gwx72_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["componentSkeleton"]=function(e,s,r,gg){
var z=gz$gwx72_2()
var b=x[1]+':componentSkeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx72_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["componentSkeleton"]=function(e,s,r,gg){
var z=gz$gwx72_3()
var b=x[2]+':componentSkeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx72_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["componentSkeleton"]=function(e,s,r,gg){
var z=gz$gwx72_4()
var b=x[3]+':componentSkeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx72_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["newFloorTemplate"]=function(e,s,r,gg){
var z=gz$gwx72_5()
var b=x[4]+':newFloorTemplate'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',9,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,10,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,11,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(cI,tM)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(hG,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(hG,aL)
if(_oz(z,14,e,s,gg)){aL.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',15,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,16,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,17,e,s,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(aL,oP)
}
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(cF,hG)
var fS=_n('view')
_rz(z,fS,'class',18,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,19,e,s,gg)){cT.wxVkey=1
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['class',22,'data-index',1],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,24,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,25,lY,oX,gg)){o4.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,20,cW,e,s,gg,oV,'item','index','index')
}
var hU=_v()
_(fS,hU)
if(_oz(z,26,e,s,gg)){hU.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',27,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,28,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,29,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(hU,x5)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(cF,fS)
_(oD,cF)
var c8=_n('view')
_rz(z,c8,'class',30,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,31,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,32,e,s,gg)){o0.wxVkey=1
var oBB=_mz(z,'createGroup',['bind:clickCreateGroup',33,'bind:showBrowserAgainModal',1,'bind:showTaskSuccessModal',2,'bind:toCreateGroup',3,'createGroupInfo',4,'list',5,'pageId',6,'query',7,'viewagain',8],[],e,s,gg)
_(o0,oBB)
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,42,e,s,gg)){cAB.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
_(oD,c8)
fE.wxXCkey=1
}
else{oD.wxVkey=2
var lCB=_v()
_(oD,lCB)
if(_oz(z,43,e,s,gg)){lCB.wxVkey=1
}
var tEB=_n('view')
_rz(z,tEB,'class',44,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,45,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_n('view')
_rz(z,bGB,'class',46,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,47,e,s,gg)){oHB.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',48,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,49,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,50,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(oHB,xIB)
}
else{oHB.wxVkey=2
}
oHB.wxXCkey=1
_(eFB,bGB)
}
var cLB=_v()
_(tEB,cLB)
if(_oz(z,51,e,s,gg)){cLB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',52,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,53,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,54,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(cLB,oNB)
}
var hMB=_v()
_(tEB,hMB)
if(_oz(z,55,e,s,gg)){hMB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',56,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,57,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,58,e,s,gg)){tSB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
_(hMB,lQB)
}
cLB.wxXCkey=1
hMB.wxXCkey=1
eFB.wxXCkey=1
_(oD,tEB)
var aDB=_v()
_(oD,aDB)
if(_oz(z,59,e,s,gg)){aDB.wxVkey=1
var eTB=_mz(z,'createGroup',['bind:clickCreateGroup',60,'bind:showBrowserAgainModal',1,'bind:showTaskSuccessModal',2,'bind:toCreateGroup',3,'createGroupInfo',4,'list',5,'pageId',6,'query',7,'viewagain',8],[],e,s,gg)
_(aDB,eTB)
}
lCB.wxXCkey=1
aDB.wxXCkey=1
aDB.wxXCkey=3
}
oD.wxXCkey=1
oD.wxXCkey=3
oD.wxXCkey=3
}
else{xC.wxVkey=2
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx72_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index.wxml'] = [$gwx72, './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index.wxml'] = $gwx72( './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3054/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index.wxml'] = [$gwx72, './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index.wxml'] = $gwx72( './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3056/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index.wxml'] = [$gwx72, './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index.wxml'] = $gwx72( './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3058/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index.wxml'] = [$gwx72, './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index.wxml'] = $gwx72( './pages/marketing/glb-components/components/jdc-productgroup/skeleton/skin_3190/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate.wxml'] = [$gwx72, './pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate.wxml'] = $gwx72( './pages/marketing/glb-components/components/jdc-superfission/skin1/template/newFloorTemplate/newFloorTemplate.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(o){var e=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],i="",u=[];return o instanceof Array&&o.length>0&&o.forEach(function(t){u.push(t)}),(i=u.join("|"))&&console.log("优惠券参数为空"),i?new Promise(function(u,c){r.getLoginPromise().then(function(a){n.request.post({url:"https://api.m.jd.com/client.action/coupon/queryCouponByPutKeyBatch",channel:"http-direct",data:{functionId:"inflateHb_queryCouponPutKeyBatch",client:"wh5",appid:"hot_channel",loginWQBiz:"mpmsku",loginType:11,body:JSON.stringify({putKeyList:i.split("|")})}}).then(function(n){var i=n.body;n.header;0==i.subCode&&i.data?u(i):102==i.subCode&&e?r.doLogin().then(function(){u(t(o,!1))}).catch(function(t){c(t)}):c({code:i.subCode})}).catch(function(t){return c(t)})}).catch(function(t){return c(t)})}):Promise.resolve({})}function o(t,e){var i=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],u={functionId:"inflateHb_getCouponByPutKey",client:"wh5",appid:"hot_channel",loginWQBiz:"mpmsku",loginType:11,body:JSON.stringify({putKey:t})};return n.request.post({url:"https://api.m.jd.com/client.action/coupon/getCouponByPutKey",data:u}).then(function(n){var u=n.body;return 102==u.subCode&&i?r.doLogin({loginColor:{biz:"mpmsku"}}).then(function(){return o(t,e,!1)}).catch(function(t){return console.warn(t),e?u:u.subCode}):e?u:u.subCode})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAdvertGroupList=exports.firstOrderGuidePopShow=exports.getGlbConfig=exports.queryjdshopfreecouponstatus=exports.drawFreeCoupon=exports.getProductGroupList=void 0;var e=Object.assign||function(t){for(var o=1;o<arguments.length;o++){var e=arguments[o];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n])}return t},n=require("../../../common/request/request"),r=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}(require("../../../common/login/login")),i=require("../../../common/cookie-v2/cookie"),u=function(){return(0,i.getCookie)("jdAddrId")||(0,i.getCookie)("jdLOCAddrId")||""};exports.getProductGroupList=function(t,o){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};if(!t)return Promise.resolve({});var c={},a={};r.needLogin&&(a={loginType:11,loginWQBiz:"unioncps"}),r.needOpenId&&(c={openId:(0,i.getCookie)("wxapp_openid")||"",platform:r.platform,mcChannel:r.mcChannel});var p=e({},a,{appid:"hot_channel",client:"wh5",functionId:"qryCompositeMaterials",loginWQBiz:"mpmsku",loginType:11,area:u(),body:JSON.stringify(e({applyKey:o||"wqshop"},c,{qryParam:JSON.stringify([{type:"productGroup",id:t,mapTo:"productGroupResult",dupliRemovalFlag:1,attributes:r.attributes||"13"}])}))});return n.request.get({url:"https://api.m.jd.com/client.action/qryCompositeMaterials",eidReport:!0,color:!0,verifyCode:"c4c59",data:p}).then(function(t){var o=t.body;return o.data&&o.data.productGroupResult?o.data.productGroupResult:{}}).catch(function(t){return console.error(t),{error:t}})},exports.drawFreeCoupon=o,exports.queryjdshopfreecouponstatus=t,exports.getGlbConfig=function(t){var o=t+"?_t="+Math.random(100);return new Promise(function(t,e){n.request.get({url:o}).then(function(o){var e=o.body;t(e)}).catch(function(t){e(t)})})},exports.firstOrderGuidePopShow=function(){var t={appid:"hot_channel",loginWQBiz:"signcomponent",loginType:11,client:"wh5",functionId:"firstOrderBack_popUpDisplay",body:JSON.stringify({})};return n.request.post({url:"https://api.m.jd.com/client.action/first/order/popUpDisplay",data:t}).then(function(t){return t.body}).catch(function(t){return console.error(t),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})},exports.getAdvertGroupList=function(t){var o={appid:"hot_channel",client:"wh5",functionId:"qryCompositeMaterials",loginWQBiz:"mpmsku",loginType:11,area:u(),body:JSON.stringify({applyKey:"wqshop",qryParam:JSON.stringify(t)})};return new Promise(function(t,e){n.request.get({url:"https://api.m.jd.com/client.action",eidReport:!0,color:!0,verifyCode:"c4c59",data:o}).then(function(o){var e=o.body;t(e)}).catch(function(t){e(t)})})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function e(t,e){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=typeof e&&"function"!=typeof e?t:e}function o(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+typeof e);t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(t,e):t.__proto__=e)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.Behavior=void 0;var r=function(){function t(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,o,r){return o&&t(e.prototype,o),r&&t(e,r),e}}(),n=function t(e,o,r){null===e&&(e=Function.prototype);var n=Object.getOwnPropertyDescriptor(e,o);if(void 0===n){var i=Object.getPrototypeOf(e);return null===i?void 0:t(i,o,r)}if("value"in n)return n.value;var s=n.get;if(void 0!==s)return s.call(r)},i=require("../../../bases/behavior.js"),s=function(s){function a(){return t(this,a),e(this,(a.__proto__||Object.getPrototypeOf(a)).apply(this,arguments))}return o(a,i.JDBehavior),r(a,[{key:"attachMethods",value:function(){n(a.prototype.__proto__||Object.getPrototypeOf(a.prototype),"attachMethods",this).call(this);var t={_emitComponentEvent:this._emitComponentEvent,showToast:this.showToast};for(var e in t){if(this.object.methods[e])throw new Error("Method "+e+" is already exists");this.object.methods[e]=t[e]}}},{key:"_emitComponentEvent",value:function(t,e){this.triggerEvent("componentevent",t,e)}},{key:"showToast",value:function(t,e,o){return"string"==typeof t?this.toast.show({icon:e||this.toast.ICON.INFO,content:t,duration:o}):this.toast.show({icon:e||this.toast.ICON.INFO,content:t.message||"",duration:o})}}]),a}();exports.Behavior=s,exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/common/stream-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PAGEID="W_jdgwxcx_glbmarket",exports.PAGE_CODE="99011438",exports.BUSTYPE="W_jdgwxcx_glbmarket_busType";
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/common/stream-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/common/zw-report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReportOrder=exports.ZwReportAddToCart=exports.ZwReportClick=exports.ZwReportPv=exports.ZwReportExpo=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var r=arguments[o];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport")),r=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(o[r]=e[r]);return o.default=e,o}(require("./stream-constants")),t=o.default.init();exports.ZwReportExpo=function(o){console.log("子午线曝光埋点----",o,o.eid),t.exposure(e({},o))},exports.ZwReportPv=function(o){console.log("子午线pv埋点----",o),t.pv(e({pageId:r.PAGEID},o))},exports.ZwReportClick=function(o){console.log("子午线点击埋点----",o,o.eid),t.click(e({},o))},exports.ZwReportAddToCart=function(o){console.log("子午线加入购物车埋点----",o,o.eid),t.addToCart(e({},o))},exports.ZwReportOrder=function(o){console.log("子午线下单成功埋点----",o,o.eid),t.order(e({},o))};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/common/zw-report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/component.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=typeof t&&"function"!=typeof t?e:t}function o(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.Component=void 0;var n=function(){function e(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,o,n){return o&&e(t.prototype,o),n&&e(t,n),t}}(),r=function e(t,o,n){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,o);if(void 0===r){var i=Object.getPrototypeOf(t);return null===i?void 0:e(i,o,n)}if("value"in r)return r.value;var a=r.get;if(void 0!==a)return a.call(n)},i=require("../../../bases/component.js"),a=function(a){function u(){return e(this,u),t(this,(u.__proto__||Object.getPrototypeOf(u)).apply(this,arguments))}return o(u,i.JDComponent),n(u,[{key:"attachMethods",value:function(){r(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"attachMethods",this).call(this);var e={_emitPageEvent:this._emitPageEvent,onComponentEvent:this.onComponentEvent};for(var t in e){if(this.object.methods[t])throw new Error("Method "+t+" is already exists");this.object.methods[t]=e[t]}}},{key:"_emitPageEvent",value:function(e,t){this.triggerEvent("pageevent",e,t)}},{key:"onComponentEvent",value:function(e){this._emitPageEvent(e.detail)}}]),u}();exports.Component=a;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/component.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-hotGoodsDialog/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportShow=exports.queryGoodsList=void 0;var e=require("../../../../../common/request/request"),o=require("../../../../../common/login/login"),t=function(e){return{url:"https://api.m.jd.com"+e.path,channel:"http-direct",eidReport:e.eidReport,color:e.color,verifyCode:e.verifyCode,data:{functionId:e.functionId,appid:"hot_channel",loginWQBiz:"signcomponent",loginType:11,body:JSON.stringify(e.params)}}};exports.queryGoodsList=function(n){return n?(0,o.getLoginPromise)({mode:"silent",loginColor:{biz:"signcomponent"}}).then(function(){return e.request.get(t({path:"/alert/explosiveAndRetainPopup",functionId:"inflateHb_explosivePopup",eidReport:!0,color:!0,verifyCode:"fafaa",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}).catch(function(){return console.warn("静默登录异常/未登录情况，直接请求爆品弹窗接口"),e.request.get(t({path:"/alert/explosiveAndRetainPopup",functionId:"inflateHb_explosivePopup",eidReport:!0,color:!0,verifyCode:"fafaa",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}):Promise.resolve({})},exports.reportShow=function(n){return n?(0,o.getLoginPromise)({mode:"silent",loginColor:{biz:"signcomponent"}}).then(function(){return e.request.get(t({path:"/alert/popupTimesReport",functionId:"inflateHb_timesReport",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}).catch(function(){return console.warn("静默登录异常/未登录情况，直接请求弹窗上报接口"),e.request.get(t({path:"/alert/popupTimesReport",functionId:"inflateHb_timesReport",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}):Promise.resolve({})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-hotGoodsDialog/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-hotGoodsDialog/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=new(function(e){return e&&e.__esModule?e:{default:e}}(require("../../behavior.js")).default)({behaviors:[],properties:{},data:{},ready:function(){}});exports.default=e.behavior;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-hotGoodsDialog/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-productgroup/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../behavior.js")),e=require("../../common/zw-report"),a=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../common/stream-constants")),r=new t.default({behaviors:[],properties:{list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:{type:String,value:""}},ready:function(){},methods:{gotoDetail:function(t){var e=t.currentTarget.dataset,a=e.index,r=e.type,i=this.data.listData[a],d=i.sku,o=i.name,s=i.img,p=i.price,u=i.pps;this.reportSkuClick({sku:d,eid:"W_jdgwxcx_glbmarket_tttsku_Sku",type:r}),this.$gotoItem({sku:d,name:o,price:p,cover:s,pps:u,ptag:this.data.list.ptag})},reportSkuClick:function(t){var r=t.sku,i=void 0===r?"":r,d=t.eid,o=void 0===d?"":d,s=t.type,p=void 0===s?"":s;(0,e.ZwReportClick)({pageId:a.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:o,eparam:{card_type:p,floorid:this.data.list.floorId,skuid:i,product_id:this.data.list.groupids,channel:this.data.query.channel||"",id:this.data.pageId}})},reportAddCart:function(t){var r=t.sku,i=void 0===r?"":r,d=t.type,o=void 0===d?"":d,s={};s[i]=1,(0,e.ZwReportAddToCart)({pageId:a.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_tttsku_Cart",eparam:{card_type:o,floorid:this.data.list.floorId,skuid:i,product_id:this.data.list.groupids,channel:this.data.query.channel||"",id:this.data.pageId},shoppingList:s})}}});exports.default=r.behavior;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-productgroup/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-retainDialog/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportShow=exports.queryGoodsList=void 0;var e=require("../../../../../common/request/request"),o=require("../../../../../common/login/login"),t=function(e){return{url:"https://api.m.jd.com"+e.path,channel:"http-direct",eidReport:e.eidReport,color:e.color,verifyCode:e.verifyCode,data:{functionId:e.functionId,appid:"hot_channel",loginWQBiz:"signcomponent",loginType:11,body:JSON.stringify(e.params)}}};exports.queryGoodsList=function(n){return n?(0,o.getLoginPromise)({mode:"silent",loginColor:{biz:"signcomponent"}}).then(function(){return e.request.get(t({path:"/alert/explosiveAndRetainPopup",functionId:"inflateHb_explosivePopup",eidReport:!0,color:!0,verifyCode:"fafaa",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}).catch(function(){return console.warn("静默登录异常/未登录情况，直接请求挽留弹窗接口"),e.request.get(t({path:"/alert/explosiveAndRetainPopup",functionId:"inflateHb_explosivePopup",eidReport:!0,color:!0,verifyCode:"fafaa",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}):Promise.resolve({})},exports.reportShow=function(n){return n?(0,o.getLoginPromise)({mode:"silent",loginColor:{biz:"signcomponent"}}).then(function(){return e.request.get(t({path:"/alert/popupTimesReport",functionId:"inflateHb_timesReport",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}).catch(function(){return console.warn("静默登录异常/未登录情况，直接请求挽留弹窗上报接口"),e.request.get(t({path:"/alert/popupTimesReport",functionId:"inflateHb_timesReport",params:n})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})}):Promise.resolve({})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-retainDialog/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-retainDialog/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=new(function(e){return e&&e.__esModule?e:{default:e}}(require("../../behavior.js")).default)({behaviors:[],properties:{},data:{},ready:function(){}});exports.default=e.behavior;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-retainDialog/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-super-turn-table/zwReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,n){if(!(e instanceof n))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var n=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var r=arguments[n];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},r=function(){function e(e,n){for(var r=0;r<n.length;r++){var o=n[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(n,r,o){return r&&e(n.prototype,r),o&&e(n,o),n}}(),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/JDReport/JDReport")).default.init(),t="W_jdgwxcx_glbmarket",a=function(e){var n={};for(var r in e)n[r]=0===e[r]||"0"===e[r]||e[r]?e[r]:"-100";return n},i=function(){function i(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e(this,i),console.log("ZwReport-params",n)}return r(i,[{key:"setCommonParam",value:function(e){var n=e.pageId,r=e.channel,o=e.floorId;this.pageid=n,this.channel=r,this.floorId=o}},{key:"exposure",value:function(e,r){var i={pageId:t,eid:e,eparam:n({id:this.pageid,floorid:this.floorId},a(n({channel:this.channel},r)))};console.log("子午线exposure埋点----",e,i),o.exposure(i)}},{key:"click",value:function(e,r){var i={pageId:t,eid:e,eparam:n({id:this.pageid,floorid:this.floorId},a(n({channel:this.channel},r)))};console.log("子午线点击埋点----",e,i),o.click(i)}}]),i}();exports.default=new i;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-super-turn-table/zwReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-superfission/common/stream-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PAGEID="W_jdgwxcx_glbmarket",exports.PAGE_CODE="99011438",exports.JION_GROUP_PRODUCT_QUERY="W_jdgwxcx_glbmarket_fission_Sku_joinGroupProductQuery",exports.JION_GROUP_COUPON_USE="W_jdgwxcx_glbmarket_fission_Click_joinGroupCouponUse",exports.CANCEL_SUBSCRIBE="W_jdgwxcx_glbmarket_fission_Click_cancelSubscribe",exports.CANCEL_FOLLOW="W_jdgwxcx_glbmarket_fission_Click_cancelFollow",exports.TASK_FAILED_CLOSE="W_jdgwxcx_glbmarket_fission_Click_taskFailedClose",exports.TASK_BROWSE_AGAIN="W_jdgwxcx_glbmarket_fission_Click_taskBrowseAgain",exports.GROUP_HISTORY="W_jdgwxcx_glbmarket_fission_Click_groupHistory",exports.ACTIVITY_RULE="W_jdgwxcx_glbmarket_fission_Click_activityRule",exports.JION_SUCCESS_CURTAIN_CLOSE="W_jdgwxcx_glbmarket_fission_Click_joinSuccessCurtainClose",exports.JION_CURTAIN_CLOSE="W_jdgwxcx_glbmarket_fission_Click_joinCurtainClose",exports.NO_USERLABEL_JION_BTN="W_jdgwxcx_glbmarket_fission_Click_noUserlabeljoinBtn",exports.MEMBER_TO_USE="W_jdgwxcx_glbmarket_fission_Click_memberToUse",exports.MEMBER_INVITATION="W_jdgwxcx_glbmarket_fission_Click_memberInvitation",exports.MEMBER_TO_MASTER_CREATE="W_jdgwxcx_glbmarket_fission_Click_memberToMasterCreate",exports.JION_GROUP="W_jdgwxcx_glbmarket_fission_Click_joinGroup",exports.LESS_POOL_CLOSE="W_jdgwxcx_glbmarket_fission_Click_lessPoolClose",exports.LESS_POOL_CREATE_GROUP="W_jdgwxcx_glbmarket_fission_Click_lessPoolCreateGroup",exports.PRIZE_VALUE_CLOSE="W_jdgwxcx_glbmarket_fission_Click_prizeValueClose",exports.NO_USERLABEL_CREATE_BTN="W_jdgwxcx_glbmarket_fission_Click_noUserlabelCreateBtn",exports.PRIZE_VALUE="W_jdgwxcx_glbmarket_fission_Click_prizeValue",exports.SECOND_CREATE="W_jdgwxcx_glbmarket_fission_Click_secondCreate",exports.MASTER_TO_USE="W_jdgwxcx_glbmarket_fission_Click_masterToUse",exports.MATER_INVITATION="W_jdgwxcx_glbmarket_fission_Click_materInvitation",exports.CREATE_GROUP="W_jdgwxcx_glbmarket_fission_Click_createGroup",exports.SHARE_CARD="W_jdgwxcx_glbmarket_fission_Click_shareCard",exports.REFUSE_LOCATION="W_jdgwxcx_glbmarket_fission_Click_refuseLocation",exports.TASK_FAIL_CURTAIN_EXPO="W_jdgwxcx_glbmarket_fission_Expo_taskFailCurtain",exports.NO_USERLABEL_JION_EXPO="W_jdgwxcx_glbmarket_fission_Expo_noUserlabeljoin",exports.MEMBER_FAILED_AWARD_EXPO="W_jdgwxcx_glbmarket_fission_Expo_memberFailedAward",exports.MEMBER_WIN_AWARD_EXPO="W_jdgwxcx_glbmarket_fission_Expo_memberWinAward",exports.MEMBER_TO_MASTER_EXPO="W_jdgwxcx_glbmarket_fission_Expo_memberToMaster",exports.JION_SUCCESS_CURTAIN_EXPO="W_jdgwxcx_glbmarket_fission_Expo_joinSuccessCurtain",exports.JION_CURTAIN_EXPO="W_jdgwxcx_glbmarket_fission_Expo_joinCurtain",exports.LESS_POOL_EXPO="W_jdgwxcx_glbmarket_fission_Expo_lessPool",exports.NO_USERLABEL_CREATE_EXPO="W_jdgwxcx_glbmarket_fission_Expo_noUserlabelCreate",exports.MASTER_FAILED_AWARD_EXPO="W_jdgwxcx_glbmarket_fission_Expo_masterFailedAward",exports.SECOND_CREATE_EXPO="W_jdgwxcx_glbmarket_fission_Expo_secondCreate",exports.MASTER_WIN_AWARD_EXPO="W_jdgwxcx_glbmarket_fission_Expo_masterWinAward",exports.MATER_INVITATIONEXPO="W_jdgwxcx_glbmarket_fission_Expo_materInvitation",exports.CREATE_GROUP_EXPO="W_jdgwxcx_glbmarket_fission_Expo_createGroup",exports.CREATE_GROUP_SUCCESS_TOAST_EXPO="W_jdgwxcx_glbmarket_fission_Expo_createGroupSuccessToast",exports.CREATE_GROUP_FAIL_TOAST_EXPO="W_jdgwxcx_glbmarket_fission_Expo_createGroupFailToast",exports.JOIN_GROUP_FAIL_TOAST_EXPO="W_jdgwxcx_glbmarket_fission_Expo_joinGroupFailToast";
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-superfission/common/stream-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-superfission/common/zw-report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReportClick=exports.ZwReportExpo=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var r=arguments[o];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&(e[t]=r[t])}return e},o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../../api/JDReport/JDReport")).default.init();exports.ZwReportExpo=function(r){console.log("子午线曝光埋点----",r,r.eid),o.exposure(e({},r))},exports.ZwReportClick=function(r){console.log("子午线点击埋点----",r,r.eid),o.click(e({},r))};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-superfission/common/zw-report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-superfission/skin1/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getRewardCarousel=exports.serviceJoinGroup=exports.serviceOpenGroup=exports.serviceMainPage=exports.getRuleInfo=void 0;var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(e[n]=o[n])}return e},t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../../../../common/request/request.js")),o=require("../../../../../../common/login/login.js"),n=require("@base/cookie"),r=function(e){(e||[]).forEach(function(e){var t=[];try{t=String(e.couponTime).split(";")[0],(t=t.split(","))[0]&&!t[1]&&e.drawTime&&(t[1]=Number(e.drawTime)+86400*t[0],t[0]=e.drawTime);var o=t.map(function(e){var t=new Date(1e3*Number(e));return t.getFullYear().toString()+"."+(t.getMonth()+1).toString()+"."+t.getDate().toString()});o.length>=2&&(t=o)}catch(e){console.log("amountFormaterr",e),t=[]}e.discount=e.prizeAmount||0,e.quota=e.quota||0,e.time=t.join("~")})},a=getApp()||{},i=a.systemInfo||{},s="develop"==a.env?"https://beta-api.m.jd.com":"https://api.m.jd.com",u={client:"ios"==i.platform?"apple":"android",clientVersion:a.version||"",build:"",uuid:(0,n.get)("wxapp_openid")||"",osVersion:i.system||"",screen:i.screenWidth+"*"+i.screenHeight||"",networkType:a.networkType||"",partner:"",forcebot:"",d_brand:i.brand||"",d_model:i.model||"",lang:i.language||"",wifiBssid:"",scope:""},c=function(t){return{url:""+s+t.path,channel:"http-direct",data:e({},u,{functionId:t.functionId,appid:"hot_channel",loginType:11,body:JSON.stringify(t.params)})}};exports.getRuleInfo=function(e){return t.get(c({path:"/superFission/getActivityRule",functionId:"superFission_getActivityRule",params:e})).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})},exports.serviceMainPage=function(e){return t.post(c({path:"/superFission/mainPage",functionId:"superFission_mainPage",params:e})).then(function(e){var t=e.body;return console.log("serviceMainPage: ",t),t}).then(function(e){return e&&e.data&&(e.data.masterRewardInfoList&&e.data.masterRewardInfoList.length>0&&r(e.data.masterRewardInfoList),e.data.memberRewardInfoList&&e.data.memberRewardInfoList.length>0&&r(e.data.memberRewardInfoList),e.data.groupInfo&&e.data.groupInfo.prizeInfoList&&e.data.groupInfo.prizeInfoList.length>0&&r(e.data.groupInfo.prizeInfoList)),e}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})},exports.serviceOpenGroup=function e(n,r){return t.post(c({path:"/superFission/openGroup",functionId:"superFission_openGroup",params:n})).then(function(t){var a=t.body;return console.log("openGroup: ",a),r||0!==a.code||102!==a.subCode?a:(0,o.doLogin)().then(function(){return e(n,!0)}).catch(function(){return wx.showToast({title:"请先登录后再试试~",icon:"none"}),{code:-1,data:null,message:"请先登录后再试试~"}})}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})},exports.serviceJoinGroup=function e(n,a){return t.post(c({path:"/superFission/joinGroup",functionId:"superFission_joinGroup",params:n})).then(function(t){var r=t.body;return console.log("joinGroup: ",r),a||0!==r.code||102!==r.subCode?r:(0,o.doLogin)().then(function(){return e(n,!0)}).catch(function(){return wx.showToast({title:"请先登录后再试试~",icon:"none"}),{code:-1,data:null,message:"请先登录后再试试~"}})}).then(function(e){return e&&e.data&&(e.data.prizeInfoList&&e.data.prizeInfoList.length>0&&r(e.data.prizeInfoList),e.data.commodityInfoList&&e.data.commodityInfoList.length>0&&(e.data.commodityInfoList=e.data.commodityInfoList.filter(function(e){return e.image&&e.skuid&&e.price}),e.data.commodityInfoList.length>=3?e.data.commodityInfoList=e.data.commodityInfoList.slice(0,3):e.data.commodityInfoList=[])),e}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})},exports.getRewardCarousel=function(e){return t.get(c({path:"/superFission/rewardCarousel",functionId:"superFission_rewardCarousel",params:e})).then(function(e){var t=e.body;return console.log("rewardCarousel: ",t),t}).catch(function(e){return console.error(e),{code:-1,data:null,message:"网络繁忙，请稍候再试"}})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-superfission/skin1/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.init=exports.addPtag=exports.addPtagExposure=void 0;var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../../../api/Ptag/report_manager_wqvue")),e="",d=[],a=exports.addPtagExposure=function(a,r){e&&a?t.default.addPtagExposure(e+a,r):a&&d.push({type:"addPtagExposure",rd:a,opts:r})},r=exports.addPtag=function(a,r){e&&a?t.default.addPtag(e+a,r):a&&d.push({type:"addPtag",rd:a,opts:r})};exports.init=function(t){t&&"string"==typeof t&&"."!=(e=t)[e.length-1]&&(e+="."),d.length>0&&(d.forEach(function(t){"addPtagExposure"==t.type?a(t.rd,t.opts):"addPtag"==t.type&&r(t.rd,t.opts)}),d=[])};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/components/jdc-superfission/skin1/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var n={100:{icon:"",content:"活动太火爆了，继续逛逛吧"},101:{icon:"",content:"活动太火爆了，继续逛逛吧"},102:{icon:"",content:"未登录"},103:{icon:"",content:"活动太火爆了，继续逛逛吧"},104:{icon:"",content:"活动太火爆了，继续逛逛吧"},105:{icon:"",content:"活动太火爆了，继续逛逛吧"},106:{icon:"",content:"活动太火爆了，继续逛逛吧"},107:{icon:"",content:"活动太火爆了，继续逛逛吧"},108:{icon:"",content:"活动太火爆了，继续逛逛吧"},109:{icon:"",content:"活动太火爆了，继续逛逛吧"},1010:{icon:"",content:"很遗憾，活动已结束，下次再来吧"},1011:{icon:"",content:"活动还未开始，等会儿再来吧"},1012:{icon:"",content:"很遗憾，活动已结束，下次再来吧"},1013:{icon:"",content:"来晚一步，该团已过期"},1014:{icon:"",content:"抱歉，您今日开团次数已达上限，明天再来吧"},1015:{icon:"",content:"抱歉，您活动期间开团次数已达上限，下次再来吧"},1016:{icon:"",content:"抱歉，您今日开团次数已达上限，明天再来吧"},1017:{icon:"",content:"来晚一步，好友的团已满员"},1021:{icon:"",content:"来晚啦，活动奖品已发完，去逛逛别的吧"},1023:{icon:"",content:"抱歉，您活动期间参团次数已达上限，下次再来吧"},1024:{icon:"",content:"抱歉，您今日参团次数已达上限，明天再来吧"},1025:{icon:"",content:"抱歉，您已经为Ta助力过啦，去看看别的活动吧"},1026:{icon:"",content:"抱歉，您今日已经为Ta助力过啦，明天再来吧"},1027:{icon:"",content:"抱歉，您今日参团次数已达上限，明天再来吧"},1050:{icon:"",content:"抱歉，您当前无法参与该活动，去看看其他活动吧"},1060:{icon:"",content:"活动太火爆了，继续逛逛吧"}};exports.default={errCodeMessage:n,compareMembers:function(n,o){var t=n.masterTag,e=o.masterTag;return t<e?1:t>e?-1:0},resetSubcode:function(n){var o=n||{};return 101!==o.subCode&&107!==o.subCode&&108!==o.subCode||(o.subCode=-1),103!==o.subCode&&104!==o.subCode&&105!==o.subCode||(o.subCode=-1),o}};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/glb-components/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){var r=[e,t].reduce(function(e,t){return t&&(e.path=t.split("?")[0]||e.path||"",e.query=e.query.concat((t.split("?")[1]||"").split("&"))),e},{query:[]});return r.path+"?"+r.query.join("&")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getFirstOrderGuideShow=exports.handleControlShowGuide=exports.convertToString=exports.exposePtag=exports.clickPtag=exports.parsePrice=exports.timeFormat=exports.banScroll=exports.set=exports.get=exports.mergeShareConfig=exports.checkTime=exports.cleanArr=void 0;var t=require("../../../api/Ptag/Ptag_utils"),r=require("../../../api/Ptag/report_manager"),o=require("./api"),n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../common/localStorage")),i=function(){try{var e=n.getSync("jdc_guide_dialog_show"),t=((new Date).getTime(),(new Date).setHours(24,0,0,0)),r=(new Date).setHours(168,0,0,0);if(!e||!e.showTime)return n.setSync("jdc_guide_dialog_show",{showTime:(new Date).setHours(168,0,0,0),count:1}),!0;if(e.showTime>=t&&e.showTime!=r&&e.count<2)return e.count=e.count+1,n.setSync("jdc_guide_dialog_show",e),!0;if(e.showTime==t&&2==e.count)return n.setSync("jdc_guide_dialog_show",{showTime:(new Date).setHours(168,0,0,0),count:0}),!1}catch(e){return!1}};exports.cleanArr=function(e){"[object Array]"!=Object.prototype.toString.call(e)&&(e=[]);for(var t=0;t<e.length;t++)void 0!==e[t]&&null!==e[t]&&"undefined"!=e[t]&&""!=e[t]||(e.splice(t,1),t--);return e},exports.checkTime=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Date.now();/^\d{10}$/.test(e+"")&&(e*=1e3),/^\d{10}$/.test(t+"")&&(t*=1e3),e=e.replace(/-/g,"/"),t=t.replace(/-/g,"/");var o=!e||(parseInt(e)==e?r>=e:r>=Date.parse(e)),n=!t||(parseInt(t)==t?r<t:r<Date.parse(t));return o?n?0:1:-1},exports.mergeShareConfig=function(t,r){var o={};return[t,r].forEach(function(t){t&&(o.title=t.title||o.title||"",o.imageUrl=t.imageUrl||o.imageUrl||"",o.path=e(o.path,t.path))}),console.log("mergeShareConfig",t,r,o),o},exports.get=function e(t,r,o){return void 0==t?o:r?("string"==typeof r&&(r=r.split(".")),r instanceof Array&&0!=r.length?e(t[r.shift()],r,o):t):t},exports.set=function(e,t,r){t&&e&&("string"==typeof t&&(t=t.split(".")),t instanceof Array&&0!=t.length&&t.forEach(function(o,n){n==t.length-1?e[o]=r:(void 0==e[o]&&(e[o]={}),e=e[o])}))},exports.banScroll=function(){},exports.timeFormat=function(e){return e<10?"0"+e:e},exports.parsePrice=function(e){if(!e)return"";var t=(e=""+e).split("."),r={integer:"",decimal:""};return r.integer=t[0],t.length>1&&(r.decimal=t[1].replace(/(0+)$/g,"")),r},exports.clickPtag=function(e,r){e&&t.PtagUtils.addPtag(e,r)},exports.exposePtag=function(e,t){e&&r.ReportManager.addPtagExposure(e,t)},exports.convertToString=function(e){var t="";try{t=JSON.stringify(e).replace(/,/g,";")}catch(e){}return t},exports.handleControlShowGuide=i,exports.getFirstOrderGuideShow=function(){return new Promise(function(e,t){try{(0,o.firstOrderGuidePopShow)().then(function(t){console.log("firstOrderRes----",t),e(!!(t&&t.data&&i()))})}catch(t){e(!1)}})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/glb-components/utils.js'});$gwx72_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_0 || [];
function gz$gwx72_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onComponentEvent'])
Z([[7],[3,'list']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_0=true;
var x=['./pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_0_1()
var hG=_mz(z,'skin-a',['bindcomponentevent',0,'list',1,'pageId',1,'query',2],[],e,s,gg)
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.wxml'] = [$gwx72_XC_0, './pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.wxml'] = $gwx72_XC_0( './pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.js";define("pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../component.js").Component)({properties:{list:Object,query:Object,pageId:String},data:{hidden:!0}},"container");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.js'});require("pages/marketing/glb-components/components/jdc-hotGoodsDialog/jdc-hotGoodsDialog.js");$gwx72_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_1 || [];
function gz$gwx72_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'scrollTrigger']],[[7],[3,'showDialog']]],[[2,'>'],[[6],[[7],[3,'showGoodsList']],[3,'length']],[1,0]]])
Z([3,'banScroll'])
Z([3,'hotdialog'])
Z([[6],[[7],[3,'list']],[3,'uid']])
Z([3,'hotdialog_bg'])
Z([[7],[3,'timeShow']])
Z([[7],[3,'showChange']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_1=true;
var x=['./pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var oJ=_mz(z,'view',['catch:touchmove',1,'class',1,'id',2],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',4,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,5,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,6,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
_(cI,oJ)
}
cI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.wxml'] = [$gwx72_XC_1, './pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.wxml'] = $gwx72_XC_1( './pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.js";define("pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var o=1;o<arguments.length;o++){var a=arguments[o];for(var e in a)Object.prototype.hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},o=require("../../../../../../bases/component.js"),a=require("../../../utils"),e=require("../../../../../../common/localStorage"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),d=require("../api"),s=require("../../../common/zw-report"),r=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(o[a]=t[a]);return o.default=t,o}(require("../../../common/stream-constants")),n=getApp(),p=n.systemInfo||{};new o.JDComponent({behaviors:[i.default],properties:{list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:{type:String,value:""}},data:{scrollTrigger:!1,showDialog:!1,showChange:!0,mpmConfig:{},mpmStyle:{},goodsPtag:"",productId:"",hotGoodsList:[],showGoodsList:[],goodsIndex:0,timeObj:{},timeShow:!1,goodsType:"2"},attached:function(){},ready:function(){var t=this;this.loadMpmConfig(),n.event.off("market:index:onPageScroll:hot"),n.event.on("market:index:onPageScroll:hot",this.onPageScroll.bind(this));var o=this.data.pageId||"";(0,e.get)("market_hotdialog_hasshow_"+o,null).then(function(o){o&&Date.now()<o?console.log("ready 爆品弹窗，当天已弹出"):t.initHotGoodsList()})},methods:{banScroll:a.banScroll,loadMpmConfig:function(){console.log("hotGoodsDialog loadMpmConfig: ",this.data);var t=this.data.list,o=t.peopleAdvertId,a=void 0===o?"":o,e=t.peoplePtag,i=void 0===e?"":e,d=t.clickNewGroupId,s=void 0===d?"":d,r=t.clickNewPtag,n=void 0===r?"":r,p=t.buyNewGroupId,l=void 0===p?"":p,g=t.buyNewPtag,h=void 0===g?"":g,u=t.oneNewGroupId,c=void 0===u?"":u,m=t.oneNewPtag,f=void 0===m?"":m,v=t.oldGroupId,I=void 0===v?"":v,P=t.oldPtag,w=void 0===P?"":P,y=t.coverGroupId,C=void 0===y?"":y,_=t.coverPtag,G=void 0===_?"":_,b=t.exposePtag,k=void 0===b?"":b,D=t.changePtag,x=void 0===D?"":D,S=t.closePtag,L=void 0===S?"":S,T=t.pullPageNum,N=void 0===T?1:T,j=t.mainTitle,O=void 0===j?"":j,E=t.effectTime,q=void 0===E?0:E,A=t.showCount,F=void 0===A?"":A,H=t.minPrice,M=void 0===H?"":H,W=t.maxPrice,R=void 0===W?"":W,U=t.showNumberType,Z=void 0===U?"2":U,$=[{productId:s,ptag:n,type:"2"},{productId:l,ptag:h,type:"3"},{productId:c,ptag:f,type:"4"},{productId:I,ptag:w,type:"5"},{productId:C,ptag:G,type:"6"}];this.data.mpmConfig={productList:$,coverGroupId:C,peopleAdvertId:a,peoplePtag:i,exposePtag:k,changePtag:x,closePtag:L,pullPageNum:N,showCount:F,minPrice:M,maxPrice:R},this.data.mpmStyle={mainTitle:O||"今日爆款推荐",effectTime:q?60*Number(q):0},this.setData({mpmConfig:this.data.mpmConfig,mpmStyle:this.data.mpmStyle,goodsType:Z})},countDown:function(t){var o=this;if(t>0){var e=parseInt(t/3600),i=parseInt(t%86400%3600/60),d=parseInt(t%86400%3600%60);this.data.timeObj={hou:(0,a.timeFormat)(e),min:(0,a.timeFormat)(i),sec:(0,a.timeFormat)(d)},this.setData({timeObj:this.data.timeObj,timeShow:!0}),this.$setTimeout(function(){return o.countDown(t-1)},1e3)}else this.setData({timeShow:!1})},initHotGoodsList:function(){var o=this,e={productQueryInfo:this.data.mpmConfig.productList||[],productId:this.data.mpmConfig.coverGroupId,groupId:this.data.mpmConfig.peopleAdvertId,backupPtag:this.data.mpmConfig.peoplePtag,popupType:"0",pageId:this.data.pageId||"",size:4,showCount:this.data.mpmConfig.showCount,minPrice:this.data.mpmConfig.minPrice,maxPrice:this.data.mpmConfig.maxPrice};(0,d.queryGoodsList)(e).then(function(i){console.log("hotGoodsDialogList: ",e,i),0===i.code&&0===i.subCode&&i.data&&i.data.products&&i.data.products.length>3&&(o.data.hotGoodsList=i.data.products||[],o.data.goodsPtag=i.data.ptag||"",o.data.productId=i.data.productId||"",o.data.hotGoodsList=o.data.hotGoodsList.map(function(o){var e=(0,a.parsePrice)(o.price)||{};return t({},o,{priceObj:e})}),(2==o.data.goodsType&&o.data.hotGoodsList.length<4||3==o.data.goodsType&&o.data.hotGoodsList.length<6||4==o.data.goodsType&&o.data.hotGoodsList.length<8)&&o.setData({showChange:!1}),o.setData({hotGoodsList:o.data.hotGoodsList,goodsPtag:o.data.goodsPtag,productId:o.data.productId}),o.changeGoodsList(o.data.goodsType))})},goToDetail:function(t){var o=t.currentTarget.dataset.item,a=this.data.goodsPtag,e=void 0===a?"":a;this.reportSkuClick(o),this.$gotoItem({sku:o.id,ptag:e})},changeGoodsList:function(t){var o=[];t=Number(t);for(var a=this.data.goodsIndex;a<this.data.goodsIndex+t;a++){var e=this.data.hotGoodsList[a%this.data.hotGoodsList.length];o.push(e)}this.setData({goodsIndex:this.data.goodsIndex+t,showGoodsList:o})},handleChange:function(){this.reportUnifyClick({eid:"W_jdgwxcx_glbmarket_baopinPop_Click_more"}),this.changeGoodsList(this.data.goodsType)},handleClose:function(){this.reportUnifyClick({eid:"W_jdgwxcx_glbmarket_baopinPop_Click_close"}),this.setData({showDialog:!1})},showHotDialog:function(){this.setData({showDialog:!0}),this.reportPopExpo();var t=this.data.pageId||"";(0,e.set)("market_hotdialog_hasshow_"+t,(new Date).setHours(24,0,0,0),{expire:"30d"})},handlePullNum:function(){var t=!0,o=1;try{var a=Number(this.data.mpmConfig.pullPageNum);return/^[1-5]$/.test(a)?o=a:a>5&&(t=!1),{pullPageFlag:t,pullNum:o}}catch(a){return{pullPageFlag:t,pullNum:o}}},onPageScroll:function(o){var a=this,i=this.data.list,s={floorId:i.floorId,name:i.name,status:0,message:""};if(!this.data.scrollTrigger){var r=this.handlePullNum(),n=r.pullPageFlag,l=r.pullNum;if(n&&o.scrollTop>p.windowHeight*l){this.data.scrollTrigger=!0,this.setData({scrollTrigger:this.data.scrollTrigger});var g=this.data.pageId||"";(0,e.get)("market_hotdialog_hasshow_"+g,null).then(function(o){o&&Date.now()<o?(console.log("爆品弹窗，当天已弹出"),a._emitComponentEvent(t({},s,{status:1,message:"爆品弹窗，当天已弹出"}))):a.data.showGoodsList.length>0?(a.showHotDialog(),a.countDown(a.data.mpmStyle.effectTime||0),(0,d.reportShow)({popupType:"0",pageId:a.data.pageId||""}),a._emitComponentEvent(s)):a._emitComponentEvent(t({},s,{status:1,message:"异常信息"+o}))})}}},reportPopExpo:function(){var t=this.data.showGoodsList.map(function(t){return{skuid:t.id}});(0,s.ZwReportExpo)({pageId:r.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_baopinPop_Exposku",eparam:{floorid:this.data.list.floorId,product_id:this.data.productId,channel:this.data.query.channel||"",id:this.data.pageId,sku:t}})},reportSkuClick:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,s.ZwReportClick)({pageId:r.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_baopinPop_Sku",eparam:{floorid:this.data.list.floorId,skuid:t.id,product_id:this.data.productId,channel:this.data.query.channel||"",id:this.data.pageId}})},reportUnifyClick:function(t){var o=t.eid,a=void 0===o?"":o,e=this.data.showGoodsList.map(function(t){return{skuid:t.id}});(0,s.ZwReportClick)({pageId:r.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:{floorid:this.data.list.floorId,product_id:this.data.productId,channel:this.data.query.channel||"",id:this.data.pageId,sku:e}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.js'});require("pages/marketing/glb-components/components/jdc-hotGoodsDialog/skin1/jdc-hotGoodsDialog.js");$gwx72_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_2 || [];
function gz$gwx72_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'styleKey']],[1,3054]])
Z([3,'onComponentEvent'])
Z([[7],[3,'list']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'styleKey']],[1,3056]])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'styleKey']],[1,3058]])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'styleKey']],[1,3190]])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_2=true;
var x=['./pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_2_1()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var fS=_mz(z,'skin_3054',['bindcomponentevent',1,'list',1,'pageId',2,'query',3],[],e,s,gg)
_(bO,fS)
}
var oP=_v()
_(r,oP)
if(_oz(z,5,e,s,gg)){oP.wxVkey=1
var cT=_mz(z,'skin_3056',['bindcomponentevent',6,'list',1,'pageId',2,'query',3],[],e,s,gg)
_(oP,cT)
}
var xQ=_v()
_(r,xQ)
if(_oz(z,10,e,s,gg)){xQ.wxVkey=1
var hU=_mz(z,'skin_3058',['bindcomponentevent',11,'list',1,'pageId',2,'query',3],[],e,s,gg)
_(xQ,hU)
}
var oR=_v()
_(r,oR)
if(_oz(z,15,e,s,gg)){oR.wxVkey=1
var oV=_mz(z,'skin_3190',['bindcomponentevent',16,'list',1,'pageId',2,'query',3],[],e,s,gg)
_(oR,oV)
}
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
oP.wxXCkey=3
xQ.wxXCkey=1
xQ.wxXCkey=3
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.wxml'] = [$gwx72_XC_2, './pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.wxml'] = $gwx72_XC_2( './pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.js";define("pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../component.js").Component)({properties:{list:Object,query:Object,pageId:String}},"container");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.js'});require("pages/marketing/glb-components/components/jdc-productgroup/jdc-productgroup.js");$gwx72_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_3 || [];
function gz$gwx72_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'hidden']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[7],[3,'listData']])
Z([3,'sku'])
Z([3,'gotoDetail'])
Z([a,[3,'sku '],[[6],[[7],[3,'list']],[3,'styleType']]])
Z([[7],[3,'index']])
Z([3,'2'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'stock']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'zeroText']])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'cart']])
Z([[7],[3,'loading']])
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_3=true;
var x=['./pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.wxml','../skeleton/skin_3054/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_3_1()
var oX=e_[x[0]].i
_ai(oX,x[1],e_,x[0],1,1)
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var t1=_v()
_(lY,t1)
var e2=function(o4,b3,x5,gg){
var f7=_mz(z,'view',['bindtap',3,'class',1,'data-index',2,'data-type',3],[],o4,b3,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,7,o4,b3,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,8,o4,b3,gg)){h9.wxVkey=1
}
else{h9.wxVkey=2
var o0=_v()
_(h9,o0)
if(_oz(z,9,o4,b3,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
}
c8.wxXCkey=1
h9.wxXCkey=1
_(x5,f7)
return x5
}
t1.wxXCkey=2
_2z(z,1,e2,e,s,gg,t1,'item','index','sku')
}
var aZ=_v()
_(r,aZ)
if(_oz(z,10,e,s,gg)){aZ.wxVkey=1
var cAB=_v()
_(aZ,cAB)
var oBB=_oz(z,11,e,s,gg)
var lCB=_gd(x[0],oBB,e_,d_)
if(lCB){
var aDB={}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[0],21,14)
}
lY.wxXCkey=1
aZ.wxXCkey=1
oX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.wxml'] = [$gwx72_XC_3, './pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.wxml'] = $gwx72_XC_3( './pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.js";define("pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}var e=require("../../../../../../bases/component.js"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),r=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../../../../common/fe_helper")),o=require("../../../api"),s={defaults:[190,190],common:[156,156],scene:[216,216],cart:[156,156],long:[216,296]};new e.JDComponent({behaviors:[a.default],properties:{list:Object,query:Object,pageId:String},data:{isLastPage:!1,listData:[],hidden:!0,loading:!0},ready:function(){this.loadData()},methods:{loadData:function(){var t=this.data.list,e=t.groupids,a=t.shownum;if(!e)return this._emitComponentEvent({floorId:this.data.list.floorId,name:this.data.list.name,status:1,message:"通天塔商品组件:商品组id没有配置"}),void this.setData({loading:!1});this.getList(e,a)},getList:function(e,a){var n=this;(0,o.getProductGroupList)(e,"wqshop",{needLogin:!1,platform:2,mcChannel:2,needOpenId:!0}).then(function(e){var o=e.list,i=void 0===o?[]:o;if(i&&i.length){var d=[],l=[],u=s[n.data.list.styleType]||s.defaults;i.forEach(function(e){var a={sku:e.skuId,img:r.getImg.apply(r,[e.image].concat(t(u))),name:e.name,price:e.pPrice,flag:"",zeroText:+e.pPrice<=0?"暂无定价":""};l.push(a)}),d=l.slice(0,a),n.setData({loading:!1,hidden:!1,listData:d}),n._emitComponentEvent({floorId:n.data.list.floorId,name:n.data.list.name,status:0,message:"通天塔商品组件:加载成功"})}else n._emitComponentEvent({floorId:n.data.list.floorId,name:n.data.list.name,status:1,message:"通天塔商品组件:商品组数量不足"}),n.setData({hidden:!0,loading:!1}),Promise.reject({message:"获取数据失败，请稍后再试"})}).catch(function(t){n._emitComponentEvent({floorId:n.data.list.floorId,name:n.data.list.name,status:1,message:"通天塔商品组件:商品组接口返回异常"}),n.setData({hidden:!0,loading:!1}),console.error("出错了",t)})},goMore:function(t){var e=t.currentTarget.dataset,a=e.url,r=e.ptag;this.$report(r),this.$goto("/pages/h5/index",{url:a})},addToCart:function(t){var e=this,a=t.currentTarget.dataset,r=a.sku,o=a.type;this.reportSkuClick({sku:r,eid:"W_jdgwxcx_glbmarket_tttsku_Cart",type:o}),this.biz.addCart({skuId:r}).then(function(t){e.reportAddCart({sku:r,type:o}),e.showToast("加入购物车成功！",e.toast.ICON.SUCCESS)}).catch(function(t){e.showToast(t,e.toast.ICON.ERROR)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.js'});require("pages/marketing/glb-components/components/jdc-productgroup/skin_3054/index.js");$gwx72_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_4 || [];
function gz$gwx72_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'hidden']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[7],[3,'loading']])
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_4=true;
var x=['./pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.wxml','../skeleton/skin_3056/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_4_1()
var eFB=e_[x[0]].i
_ai(eFB,x[1],e_,x[0],1,1)
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(r,oHB)
if(_oz(z,1,e,s,gg)){oHB.wxVkey=1
var xIB=_v()
_(oHB,xIB)
var oJB=_oz(z,2,e,s,gg)
var fKB=_gd(x[0],oJB,e_,d_)
if(fKB){
var cLB={}
var cur_globalf=gg.f
xIB.wxXCkey=3
fKB(cLB,cLB,xIB,gg)
gg.f=cur_globalf
}
else _w(oJB,x[0],12,14)
}
bGB.wxXCkey=1
oHB.wxXCkey=1
eFB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.wxml'] = [$gwx72_XC_4, './pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.wxml'] = $gwx72_XC_4( './pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.js";define("pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}var e=require("../../../../../../bases/component.js"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),n=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../../../../common/fe_helper")),o=require("../../../api"),s={defaults:[190,190],common:[156,156],scene:[216,216],cart:[156,156],long:[216,296]};new e.JDComponent({behaviors:[a.default],properties:{list:Object,query:Object,pageId:String},data:{isLastPage:!1,listData:[],hidden:!0,loading:!0},ready:function(){this.loadData()},methods:{loadData:function(){var t=this.data.list,e=t.groupids,a=t.shownum;if(!e)return this._emitComponentEvent({floorId:this.data.list.floorId,name:this.data.list.name,status:1,message:"通天塔商品组件:商品组id没有配置"}),void this.setData({loading:!1});this.getList(e,a)},getList:function(e,a){var r=this;(0,o.getProductGroupList)(e,"wqshop",{needLogin:!1,platform:2,mcChannel:2,needOpenId:!0}).then(function(e){var o=e.list,i=void 0===o?[]:o;if(i&&i.length){var d=[],l=[],u=s[r.data.list.styleType]||s.defaults;i.forEach(function(e){var a={sku:e.skuId,img:n.getImg.apply(n,[e.image].concat(t(u))),name:e.name,price:e.pPrice,flag:"",zeroText:+e.pPrice<=0?"暂无定价":""};l.push(a)}),d=l.slice(0,a),r.setData({loading:!1,hidden:!1,listData:d}),r._emitComponentEvent({floorId:r.data.list.floorId,name:r.data.list.name,status:0,message:"通天塔商品组件:加载成功"})}else r._emitComponentEvent({floorId:r.data.list.floorId,name:r.data.list.name,status:1,message:"通天塔商品组件:商品组数量不足"}),r.setData({hidden:!0,loading:!1}),Promise.reject({message:"获取数据失败，请稍后再试"})}).catch(function(t){r._emitComponentEvent({floorId:r.data.list.floorId,name:r.data.list.name,status:1,message:"通天塔商品组件:商品组接口返回异常"}),r.setData({hidden:!0,loading:!1}),console.error("出错了",t)})},goMore:function(t){var e=t.currentTarget.dataset,a=e.url,n=e.ptag;this.$report(n),this.$goto("/pages/h5/index",{url:a})},addToCart:function(t){var e=this,a=t.currentTarget.dataset.sku;this.biz.addCart({skuId:a}).then(function(t){e.showToast("加入购物车成功！",e.toast.ICON.SUCCESS)}).catch(function(t){e.showToast(t,e.toast.ICON.ERROR)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.js'});require("pages/marketing/glb-components/components/jdc-productgroup/skin_3056/index.js");$gwx72_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_5 || [];
function gz$gwx72_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'hidden']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'jdc-seckill_v1'])
Z([[6],[[7],[3,'list']],[3,'url']])
Z([3,'jdc-seckill_v1__pro'])
Z([3,'item'])
Z([[7],[3,'listData']])
Z([3,'sku'])
Z([3,'gotoDetail'])
Z([3,'jdc-seckill_v1__item'])
Z([[7],[3,'index']])
Z([3,'4'])
Z([[6],[[7],[3,'item']],[3,'flag']])
Z(z[2])
Z([[7],[3,'loading']])
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_5=true;
var x=['./pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.wxml','../skeleton/skin_3058/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_5_1()
var oNB=e_[x[0]].i
_ai(oNB,x[1],e_,x[0],1,1)
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',1,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,2,e,s,gg)){aRB.wxVkey=1
}
var tSB=_mz(z,'view',['scrollX',-1,'class',3],[],e,s,gg)
var bUB=_v()
_(tSB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'data-type',3],[],oXB,xWB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,11,oXB,xWB,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=2
_2z(z,5,oVB,e,s,gg,bUB,'item','index','sku')
var eTB=_v()
_(tSB,eTB)
if(_oz(z,12,e,s,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
_(lQB,tSB)
aRB.wxXCkey=1
_(cOB,lQB)
}
var oPB=_v()
_(r,oPB)
if(_oz(z,13,e,s,gg)){oPB.wxVkey=1
var c3B=_v()
_(oPB,c3B)
var o4B=_oz(z,14,e,s,gg)
var l5B=_gd(x[0],o4B,e_,d_)
if(l5B){
var a6B={}
var cur_globalf=gg.f
c3B.wxXCkey=3
l5B(a6B,a6B,c3B,gg)
gg.f=cur_globalf
}
else _w(o4B,x[0],28,14)
}
cOB.wxXCkey=1
oPB.wxXCkey=1
oNB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.wxml'] = [$gwx72_XC_5, './pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.wxml'] = $gwx72_XC_5( './pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.js";define("pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}var e=require("../../../../../../bases/component.js"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../../../../common/fe_helper")),n=require("../../../api"),s={defaults:[190,190],common:[156,156],scene:[216,216],cart:[156,156],long:[216,296]};new e.JDComponent({behaviors:[a.default],properties:{list:Object,query:Object,pageId:String},data:{isLastPage:!1,listData:[],hidden:!0,loading:!0},ready:function(){this.loadData()},methods:{loadData:function(){var t=this.data.list,e=t.groupids,a=t.shownum;if(!e)return this._emitComponentEvent({floorId:this.data.list.floorId,name:this.data.list.name,status:1,message:"通天塔商品组件:商品组id没有配置"}),void this.setData({loading:!1});this.getList(e,a)},getList:function(e,a){var r=this;(0,n.getProductGroupList)(e,"wqshop",{needLogin:!1,platform:2,mcChannel:2,needOpenId:!0}).then(function(e){var n=e.list,i=void 0===n?[]:n;if(i&&i.length){var d=[],l=[],u=s[r.data.list.styleType]||s.defaults;i.forEach(function(e){var a={sku:e.skuId,img:o.getImg.apply(o,[e.image].concat(t(u))),name:e.name,price:e.pPrice,flag:"",zeroText:+e.pPrice<=0?"暂无定价":""};l.push(a)}),d=l.slice(0,a),r.setData({loading:!1,hidden:!1,listData:d}),r._emitComponentEvent({floorId:r.data.list.floorId,name:r.data.list.name,status:0,message:"通天塔商品组件:加载成功"})}else r._emitComponentEvent({floorId:r.data.list.floorId,name:r.data.list.name,status:1,message:"通天塔商品组件:商品组数量不足"}),r.setData({hidden:!0,loading:!1}),Promise.reject({message:"获取数据失败，请稍后再试"})}).catch(function(t){r._emitComponentEvent({floorId:r.data.list.floorId,name:r.data.list.name,status:1,message:"通天塔商品组件:商品组接口返回异常"}),r.setData({hidden:!0,loading:!1}),console.error("出错了",t)})},goMore:function(t){var e=t.currentTarget.dataset,a=e.url,o=e.ptag;this.$report(o),this.$goto(a,{ptag:o})},addToCart:function(t){var e=this,a=t.currentTarget.dataset.sku;this.biz.addCart({skuId:a}).then(function(t){e.showToast("加入购物车成功！",e.toast.ICON.SUCCESS)}).catch(function(t){e.showToast(t,e.toast.ICON.ERROR)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.js'});require("pages/marketing/glb-components/components/jdc-productgroup/skin_3058/index.js");$gwx72_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_6 || [];
function gz$gwx72_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'hidden']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[7],[3,'loading']])
Z([3,'componentSkeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_6=true;
var x=['./pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.wxml','../skeleton/skin_3190/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_6_1()
var e8B=e_[x[0]].i
_ai(e8B,x[1],e_,x[0],1,1)
var b9B=_v()
_(r,b9B)
if(_oz(z,0,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(r,o0B)
if(_oz(z,1,e,s,gg)){o0B.wxVkey=1
var xAC=_v()
_(o0B,xAC)
var oBC=_oz(z,2,e,s,gg)
var fCC=_gd(x[0],oBC,e_,d_)
if(fCC){
var cDC={}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[0],11,14)
}
b9B.wxXCkey=1
o0B.wxXCkey=1
e8B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.wxml'] = [$gwx72_XC_6, './pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.wxml'] = $gwx72_XC_6( './pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.js";define("pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),a=require("../../../api");new t.JDComponent({behaviors:[e.default],properties:{list:Object,query:Object,pageId:String},data:{isLastPage:!1,listData:[],hidden:!0,loading:!0},ready:function(){this.loadData()},methods:{loadData:function(){var t=this.data.list,e=t.groupids,a=t.shownum;if(!e)return this._emitComponentEvent({floorId:this.data.list.floorId,name:this.data.list.name,status:1,message:"通天塔商品组件:商品组id没有配置"}),void this.setData({loading:!1});this.getList(e,a)},getList:function(t,e){var s=this;(0,a.getProductGroupList)(t,"wqshop",{needLogin:!1,platform:2,mcChannel:2,needOpenId:!0}).then(function(t){var a=t.list,i=void 0===a?[]:a;if(i&&i.length){var o=[],n=[];i.forEach(function(t){var e={sku:t.skuId,img:t.image,name:t.name,price:t.pPrice,flag:"",zeroText:+t.pPrice<=0?"暂无定价":""};n.push(e)}),o=n.slice(0,e),s.setData({loading:!1,hidden:!1,listData:o}),s._emitComponentEvent({floorId:s.data.list.floorId,name:s.data.list.name,status:0,message:"通天塔商品组件:加载成功"})}else s._emitComponentEvent({floorId:s.data.list.floorId,name:s.data.list.name,status:1,message:"通天塔商品组件:商品组数量不足"}),s.setData({hidden:!0,loading:!1}),Promise.reject({message:"获取数据失败，请稍后再试"})}).catch(function(t){s._emitComponentEvent({floorId:s.data.list.floorId,name:s.data.list.name,status:1,message:"通天塔商品组件:商品组接口返回异常"}),s.setData({hidden:!0,loading:!1}),console.error("出错了",t)})},goMore:function(t){var e=t.currentTarget.dataset,a=e.url,s=e.ptag;this.$report(s),this.$goto("/pages/h5/index",{url:a})},addToCart:function(t){var e=this,a=t.currentTarget.dataset.sku;this.biz.addCart({skuId:a}).then(function(t){e.showToast("加入购物车成功！",e.toast.ICON.SUCCESS)}).catch(function(t){e.showToast(t,e.toast.ICON.ERROR)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.js'});require("pages/marketing/glb-components/components/jdc-productgroup/skin_3190/index.js");$gwx72_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_7 || [];
function gz$gwx72_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onComponentEvent'])
Z([[7],[3,'list']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_7=true;
var x=['./pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_7_1()
var oFC=_mz(z,'skin-a',['bindcomponentevent',0,'list',1,'pageId',1,'query',2],[],e,s,gg)
_(r,oFC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.wxml'] = [$gwx72_XC_7, './pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.wxml'] = $gwx72_XC_7( './pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.js";define("pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../component.js").Component)({properties:{list:Object,query:Object,pageId:String},data:{hidden:!0}},"container");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.js'});require("pages/marketing/glb-components/components/jdc-retainDialog/jdc-retainDialog.js");$gwx72_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_8 || [];
function gz$gwx72_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'retainTrigger']],[[7],[3,'showDialog']]])
Z([3,'banScroll'])
Z([3,'retain'])
Z([[6],[[7],[3,'list']],[3,'uid']])
Z([[2,'?:'],[[6],[[7],[3,'mpmStyle']],[3,'guideImg']],[1,'retain_bg retain_bg_withlink'],[1,'retain_bg']])
Z([[6],[[7],[3,'mpmStyle']],[3,'guideImg']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_8=true;
var x=['./pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_8_1()
var oHC=_v()
_(r,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var lIC=_mz(z,'view',['catch:touchmove',1,'class',1,'id',2],[],e,s,gg)
var aJC=_n('view')
_rz(z,aJC,'class',4,e,s,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,5,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,6,e,s,gg)){eLC.wxVkey=1
}
tKC.wxXCkey=1
eLC.wxXCkey=1
_(lIC,aJC)
_(oHC,lIC)
}
oHC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.wxml'] = [$gwx72_XC_8, './pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.wxml'] = $gwx72_XC_8( './pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.js";define("pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var o=arguments[a];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},a=require("../../../../../../bases/component.js"),o=require("../../../utils"),i=require("../../../../../../common/localStorage"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),d=require("../api"),s=require("../../../common/zw-report"),n=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(a[o]=t[o]);return a.default=t,a}(require("../../../common/stream-constants")),r=getApp(),l=null;new a.JDComponent({behaviors:[e.default],properties:{list:Object,query:Object,pageId:String},data:{retainTrigger:!1,showDialog:!1,mpmConfig:{},mpmStyle:{},goodsPtag:"",productId:"",allGoodsList:[],showGoodsList:[],goodsIndex:0},attached:function(){},ready:function(){var t=this;this.loadMpmConfig();var a=this.data.pageId||"";(0,i.get)("market_retaindialog_hasshow_"+a,null).then(function(a){console.log("retain -- 读取缓存1 -- ",Date.now()," -- ",a),a&&Date.now()<a?(console.log("ready retain 挽留弹窗，当天已弹出"),t._emitComponentEvent({floorId:t.data.list.floorId,name:t.data.list.name,status:0,message:"挽留弹窗组件:挽留弹窗，当天已弹出"})):t.initGoodsList()}),r.event.off("market:index:onOpenRetainDialog"),r.event.on("market:index:onOpenRetainDialog",this.onOpenRetainDialog.bind(this))},detached:function(){},methods:{banScroll:o.banScroll,loadMpmConfig:function(){console.log("retainDialog loadMpmConfig: ",this.data);var t=this.data.list,a=t.peopleAdvertId,o=void 0===a?"":a,i=t.peoplePtag,e=void 0===i?"":i,d=t.clickNewGroupId,s=void 0===d?"":d,n=t.clickNewPtag,r=void 0===n?"":n,l=t.buyNewGroupId,p=void 0===l?"":l,g=t.buyNewPtag,c=void 0===g?"":g,u=t.oneNewGroupId,h=void 0===u?"":u,m=t.oneNewPtag,f=void 0===m?"":m,I=t.oldGroupId,v=void 0===I?"":I,w=t.oldPtag,_=void 0===w?"":w,P=t.coverGroupId,C=void 0===P?"":P,k=t.coverPtag,y=void 0===k?"":k,x=t.exposePtag,G=void 0===x?"":x,D=t.leavePtag,L=void 0===D?"":D,b=t.changePtag,S=void 0===b?"":b,O=t.closePtag,j=void 0===O?"":O,E=t.mainTitle,q=void 0===E?"":E,T=t.guideImg,R=void 0===T?"":T,A=t.showCount,N=void 0===A?"":A,M=t.minPrice,W=void 0===M?"":M,U=t.maxPrice,Z=void 0===U?"":U,z=[{productId:s,ptag:r,type:"2"},{productId:p,ptag:c,type:"3"},{productId:h,ptag:f,type:"4"},{productId:v,ptag:_,type:"5"},{productId:C,ptag:y,type:"6"}];this.data.mpmConfig={productList:z,coverGroupId:C,peopleAdvertId:o,peoplePtag:e,exposePtag:G,leavePtag:L,changePtag:S,closePtag:j,showCount:N,minPrice:W,maxPrice:Z},this.data.mpmStyle={mainTitle:(q||"以下商品正在疯抢，要再看看吗").slice(0,14),guideImg:R||""},this.setData({mpmConfig:this.data.mpmConfig,mpmStyle:this.data.mpmStyle})},initGoodsList:function(){var a=this,i={productQueryInfo:this.data.mpmConfig.productList||[],productId:this.data.mpmConfig.coverGroupId,groupId:this.data.mpmConfig.peopleAdvertId,backupPtag:this.data.mpmConfig.peoplePtag,popupType:"1",pageId:this.data.pageId||"",size:6,showCount:this.data.mpmConfig.showCount,minPrice:this.data.mpmConfig.minPrice,maxPrice:this.data.mpmConfig.maxPrice};(0,d.queryGoodsList)(i).then(function(i){0===i.code&&0===i.subCode&&i.data&&i.data.products&&i.data.products.length>5?(a.data.allGoodsList=i.data.products||[],a.data.goodsPtag=i.data.ptag||"",a.data.productId=i.data.productId||"",a.data.allGoodsList=a.data.allGoodsList.map(function(a){var i=(0,o.parsePrice)(a.price)||{};return t({},a,{priceObj:i})}),a.setData({allGoodsList:a.data.allGoodsList,goodsPtag:a.data.goodsPtag,productId:a.data.productId}),a.changeGoodsList(3),a._emitComponentEvent({floorId:a.data.list.floorId,name:a.data.list.name,status:0,message:"挽留弹窗组件:加载成功"})):a._emitComponentEvent({floorId:a.data.list.floorId,name:a.data.list.name,status:1,message:"挽留弹窗组件:挽留弹窗，商品数量不足"})})},goToDetail:function(t){var a=t.currentTarget.dataset.item,o=this.data.goodsPtag,i=void 0===o?"":o;this.reportSkuClick(a),this.$gotoItem({sku:a.id,ptag:i})},changeGoodsList:function(t){for(var a=[],o=this.data.goodsIndex;o<this.data.goodsIndex+t;o++){var i=this.data.allGoodsList[o%this.data.allGoodsList.length];a.push(i)}this.setData({goodsIndex:this.data.goodsIndex+t,showGoodsList:a})},handleLeave:function(){this.reportUnifyClick({eid:"W_jdgwxcx_glbmarket_wanliuPop_Click_leave"}),this.setData({showDialog:!1}),l?l():this.$goto("/pages/index/index")},handleChange:function(){this.reportUnifyClick({eid:"W_jdgwxcx_glbmarket_wanliuPop_Click_more"}),this.changeGoodsList(3)},handleClose:function(){this.reportUnifyClick({eid:"W_jdgwxcx_glbmarket_wanliuPop_Click_close"}),this.setData({showDialog:!1})},showRetainDialog:function(){this.setData({showDialog:!0}),this.reportPopExpo();try{var t=this.data.pageId||"";(0,i.set)("market_retaindialog_hasshow_"+t,(new Date).setHours(24,0,0,0),{expire:"30d"}),console.log("retain -- 设置缓存成功")}catch(t){console.log("retain -- 设置缓存失败: ",t)}},onOpenRetainDialog:function(t){var a=this;if(console.log("%c onOpenRetainDialog: ","color: yellow",t,this.data.showGoodsList),!this.data.retainTrigger&&this.data.showGoodsList.length>0){this.data.retainTrigger=!0,this.setData({retainTrigger:this.data.retainTrigger});var o=this.data.pageId||"";(0,i.get)("market_retaindialog_hasshow_"+o,null).then(function(o){console.log("retain -- 读取缓存2 -- ",Date.now()," -- ",o),o&&Date.now()<o?(console.log("retain 挽留弹窗，当天已弹出"),t&&t()):(a.showRetainDialog(),(0,d.reportShow)({popupType:"1",pageId:a.data.pageId||""}),l=t)})}else t&&t()},reportPopExpo:function(){var t=this.data.showGoodsList.map(function(t){return{skuid:t.id}});(0,s.ZwReportExpo)({pageId:n.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_wanliuPop_Exposku",eparam:{imageurl:this.data.list.guideImg||"",floorid:this.data.list.floorId,product_id:this.data.productId,channel:this.data.query.channel||"",id:this.data.pageId,sku:t}})},reportSkuClick:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,s.ZwReportClick)({pageId:n.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_wanliuPop_Sku",eparam:{imageurl:this.data.list.guideImg||"",floorid:this.data.list.floorId,skuid:t.id,product_id:this.data.productId,channel:this.data.query.channel||"",id:this.data.pageId}})},reportUnifyClick:function(t){var a=t.eid,o=void 0===a?"":a,i=this.data.showGoodsList.map(function(t){return{skuid:t.id}});(0,s.ZwReportClick)({pageId:n.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:o,eparam:{imageurl:this.data.list.guideImg||"",floorid:this.data.list.floorId,product_id:this.data.productId,channel:this.data.query.channel||"",id:this.data.pageId,sku:i}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.js'});require("pages/marketing/glb-components/components/jdc-retainDialog/skin1/jdc-retainDialog.js");$gwx72_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_9 || [];
function gz$gwx72_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_9=true;
var x=['./pages/marketing/glb-components/components/jdc-super-turn-sku/index.wxml','../../../glb/taro3/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_9_1()
var oNC=e_[x[0]].i
_ai(oNC,x[1],e_,x[0],1,1)
var xOC=_v()
_(r,xOC)
var oPC=_oz(z,1,e,s,gg)
var fQC=_gd(x[0],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[0],2,14)
oNC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-super-turn-sku/index.wxml'] = [$gwx72_XC_9, './pages/marketing/glb-components/components/jdc-super-turn-sku/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-super-turn-sku/index.wxml'] = $gwx72_XC_9( './pages/marketing/glb-components/components/jdc-super-turn-sku/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-super-turn-sku/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-super-turn-sku/index.js";define("pages/marketing/glb-components/components/jdc-super-turn-sku/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../glb/taro3/runtime"),require("../../../glb/taro3/taro"),require("../../../glb/taro3/common"),(wx._marketGlbComp=wx._marketGlbComp||[]).push([["pages/marketing/glb-components/components/jdc-super-turn-sku/index","comp","custom-wrapper"],{"0vqp":function(t,e){t.exports=require("@plato/tarojs/shared")},"3jax":function(t,e){t.exports=require("@plato/tarojs/components")},"7T+U":function(t,e,c){},"A/y9":function(t,e){t.exports=require("../../../../../common/cookie-v2/cookie")},Do1y:function(t,e,c){c.r(e),c("pM/v"),c("qIJj");var a=c("JKY5"),n=c("x+uP"),o=c("VTBJ"),r=c("HaE+"),i=c("ODXe"),s=c("3jax"),u=c("cDcd"),l=c("3ERX"),d=c.n(l),p=(c("Y1k5"),c("F5FC")),j=function(){return Object(p.jsxs)(s.View,{className:"empty-wrap",children:[Object(p.jsx)(s.Image,{className:"empty-img",src:"https://img12.360buyimg.com/imagetools/jfs/t1/215198/21/22191/53577/63496103E7d153f0e/6b087338fd4426ec.png"}),Object(p.jsx)(s.Text,{className:"empty-txt",children:"暂时没有合适的商品"})]})},m=function(){var t=function(){};return d.a.getEnv()===d.a.ENV_TYPE.WEAPP&&(t=c("nFWt").goto),t}(),b=(function(){var t=function(){};d.a.getEnv()===d.a.ENV_TYPE.WEAPP&&(t=c("fRHZ").doLogin)}(),c("guSr")),g=c("1OyB"),f=c("vuIU"),h=c("rePB"),x=c("VWz9"),k=c.n(x).a.init(),v="99011438",O=function(t){var e={};for(var c in t)e[c]=0===t[c]||"0"===t[c]||t[c]?t[c]:"-100";return e},I=new(function(){function t(){Object(g.a)(this,t),Object(h.a)(this,"logUtil",void 0),Object(h.a)(this,"logUtilIns",void 0),Object(h.a)(this,"pageid",void 0),Object(h.a)(this,"channel",void 0),Object(h.a)(this,"floorId",void 0)}return Object(f.a)(t,[{key:"setCommonParam",value:function(t){var e=t.pageId,c=t.channel,a=t.floorId;this.pageid=e,this.channel=c,this.floorId=a}},{key:"exposure",value:function(t,e){var c={pageId:v+String(this.pageid).padStart(6,"0"),eid:t,eparam:Object(o.a)({id:this.pageid,floorid:this.floorId},O(Object(o.a)({channel:this.channel},e)))};null===k||void 0===k||k.exposure(c)}},{key:"click",value:function(t,e){var c={pageId:v+String(this.pageid).padStart(6,"0"),eid:t,eparam:Object(o.a)({id:this.pageid,floorid:this.floorId},O(Object(o.a)({channel:this.channel},e)))};null===k||void 0===k||k.click(c)}}])}()),y=(c("jwyg"),function(t){var e=this,c=t.glbConfig,a=t.productList,n=t.groupId,o=t.isRisk,r=function(t){var e=t.id;b.a.clickSkuReport({skuId:e,superProjectId:c.superActId}),I.click("W_jdgwxcx_glbmarket_superwheel_Sku",{type:2,activityid:c.superActId,product_id:n,skuid:e}),m("/pages/item/detail/detail",{sku:e})};return a&&0!=a.length?Object(p.jsx)(s.View,{className:"jdc-turn-sku",children:a.map(function(t,a){return Object(p.jsxs)(s.View,{className:"jdc-turn-sku-item",onClick:r.bind(e,t),children:[Object(p.jsx)(s.View,{className:"jdc-turn-sku-item-top",children:Object(p.jsx)(s.Image,{mode:"aspectFit",src:t.image||"https://img12.360buyimg.com/imagetools/jfs/t1/21044/32/18536/1304/62f4ada3Ef6538a04/c6250e7b7ddf8679.png","lazy-load":!0,className:"jdc-turn-sku-img"})}),Object(p.jsxs)(s.View,{className:"jdc-turn-sku-item-bottom",children:[Object(p.jsx)(s.View,{className:"jdc-turn-sku-desc ellipse",children:t.name}),Object(p.jsxs)(s.View,{className:"jdc-turn-sku-price",children:[Object(p.jsx)(s.Text,{className:"jdc-turn-sku-stag",children:"¥"}),Object(p.jsx)(s.Text,{children:t.priceInt}),t.priceFloat?Object(p.jsxs)(s.Text,{className:"jdc-turn-sku-stag",children:[".",t.priceFloat]}):null]})]}),!o&&Object(p.jsx)(s.View,{className:"jdc-turn-sku-btn-wrap",style:{backgroundImage:"url(".concat(c.skuListBtnBg||"https://img13.360buyimg.com/imagetools/jfs/t1/70382/20/23451/15346/63b6ba86F1fd84fa3/05fd7afef88ab6d3.png",")")}})]},"".concat(t.id,"-").concat(a))})}):Object(p.jsx)(j,{})}),w=(c("7T+U"),d.a.getApp()),N=c("faye"),q=c.n(N),C={component:!0,usingComponents:{}};Component(Object(a.createNativeComponentConfig)(function(t){var e=t.glbConfig,c=t.query,a=t.pageId,l=Object(u.useState)(!1),m=Object(i.a)(l,2),g=m[0],f=m[1],h=Object(u.useState)(),x=Object(i.a)(h,2),k=x[0],v=x[1],O=Object(u.useState)(),N=Object(i.a)(O,2),q=N[0],C=N[1],T=Object(u.useState)(0),S=Object(i.a)(T,2),V=S[0],F=S[1],E=Object(u.useState)(!0),_=Object(i.a)(E,2),P=_[0],R=_[1],A=Object(u.useState)(!1),B=Object(i.a)(A,2),L=B[0],D=B[1],W=function(){var t=Object(r.a)(Object(n.a)().mark(function t(){var c,a,r,i,s;return Object(n.a)().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,b.a.turntableSkuList({superProjectId:e.superActId});case 2:c=t.sent,f(!0),0==c.code&&0==c.subCode&&c.data&&(a=c.data.productInfoList,D(c.data.riskFlag||c.data.joyvScoreFlag||c.data.refundFlag),2==a.length&&a[0]&&a[1]&&a[0].title&&a[1].title&&(r=a[0],i=a[1],s=function(t){var e="".concat(!t.price||t.price<=0?"":t.price).split(".")||[];return Object(o.a)(Object(o.a)({},t),{},{priceInt:e[0],priceFloat:e[1]})},r.products=(r.products||[]).map(s),i.products=(i.products||[]).map(s),v(r),C(i)));case 5:case"end":return t.stop()}},t)}));return function(){return t.apply(this,arguments)}}();Object(u.useEffect)(function(){e.superFlag&&e.superActId&&W(),w.event.off("market:component:scrollToTurnSku".concat(a)),w.event.on("market:component:scrollToTurnSku".concat(a),function(){t.$scope.createSelectorQuery().select("#turnTabSku").boundingClientRect(function(t){t&&d.a.pageScrollTo({scrollTop:t.top,duration:300})}).exec()}),w.event.off("market:component:turnIsEmptyCallBack".concat(a)),w.event.on("market:component:turnIsEmptyCallBack".concat(a),function(t,e){R(t),e&&W(),w.event.off("market:component:turnIsEmptyCallBack")}),I.setCommonParam({floorId:e.floorId,channel:c.channel,pageId:a})},[]);var J=function(t,c){c.stopPropagation(),c.preventDefault(),I.click("W_jdgwxcx_glbmarket_superwheel_Click_skuTab",{type:2,activityid:null===e||void 0===e?void 0:e.superActId,click_pos:t+1}),F(t)};return P||!g?null:k&&q?Object(p.jsx)(s.View,{className:"turn-table-sku",id:"turnTabSku",children:Object(p.jsxs)(s.View,{className:"turn-sku-cont",children:[!L&&Object(p.jsx)(s.Image,{className:"turn-table-title",src:e.skuListTitleImg||"https://img12.360buyimg.com/imagetools/jfs/t1/166704/28/32581/8911/63b2a66aFe2cbfb11/a2292307496ca5ed.png"}),Object(p.jsxs)(s.View,{className:"turn-table-head",children:[Object(p.jsxs)(s.View,{className:"turn-table-head-item",onClick:J.bind(this,0),children:[Object(p.jsx)(s.Text,{children:null===k||void 0===k?void 0:k.title}),0==V&&Object(p.jsx)(s.View,{className:"turn-table-head-item-current"})]}),Object(p.jsxs)(s.View,{className:"turn-table-head-item",onClick:J.bind(this,1),children:[Object(p.jsx)(s.Text,{children:null===q||void 0===q?void 0:q.title}),1==V&&Object(p.jsx)(s.View,{className:"turn-table-head-item-current"})]})]}),0==V?Object(p.jsx)(y,{productList:null===k||void 0===k?void 0:k.products,groupId:null===k||void 0===k?void 0:k.productId,glbConfig:e,query:c,pageId:a,isRisk:L},null===k||void 0===k?void 0:k.productId):null,1==V?Object(p.jsx)(y,{productList:null===q||void 0===q?void 0:q.products,groupId:null===q||void 0===q?void 0:q.productId,glbConfig:e,query:c,pageId:a,isRisk:L},null===q||void 0===q?void 0:q.productId):null]})}):Object(p.jsxs)(s.View,{className:"turn-table-sku",id:"turnTabSku",children:[Object(p.jsx)(s.Image,{className:"turn-table-title",src:e.skuListTitleImg||"https://img12.360buyimg.com/imagetools/jfs/t1/166704/28/32581/8911/63b2a66aFe2cbfb11/a2292307496ca5ed.png"}),Object(p.jsx)(j,{})]})},u,q.a,C))},F5FC:function(t,e){t.exports=require("@plato/tarojs/react-jsx-runtime")},JKY5:function(t,e){t.exports=require("@plato/tarojs/runtime")},NGlB:function(t,e){t.exports=require("../../../../../common/request/request")},VWz9:function(t,e){t.exports=require("../../../../../api/JDReport/JDReport")},Vlrr:function(t,e){t.exports=require("@plato/tarojs/taro")},Y1k5:function(t,e,c){},cDcd:function(t,e){t.exports=require("@plato/tarojs/react")},fRHZ:function(t,e){t.exports=require("../../../../../common/login/login.js")},faye:function(t,e){t.exports=require("@plato/tarojs/react-dom")},jwyg:function(t,e,c){},nFWt:function(t,e){t.exports=require("../../../../../common/navigator.js")},"pM/v":function(t,e){t.exports=require("@plato/tarojs/platform-runtime")}},[["Do1y","runtime","taro","common"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-super-turn-sku/index.js'});require("pages/marketing/glb-components/components/jdc-super-turn-sku/index.js");$gwx72_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_10 || [];
function gz$gwx72_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_10=true;
var x=['./pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.wxml','../../../../../glb/taro3/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_10_1()
var oTC=e_[x[0]].i
_ai(oTC,x[1],e_,x[0],1,1)
var cUC=_v()
_(r,cUC)
var oVC=_oz(z,1,e,s,gg)
var lWC=_gd(x[0],oVC,e_,d_)
if(lWC){
var aXC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cUC.wxXCkey=3
lWC(aXC,aXC,cUC,gg)
gg.f=cur_globalf
}
else _w(oVC,x[0],2,14)
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.wxml'] = [$gwx72_XC_10, './pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.wxml'] = $gwx72_XC_10( './pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.js";define("pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../glb/taro3/runtime"),require("../../../../../glb/taro3/taro"),require("../../../../../glb/taro3/common"),(wx._marketGlbComp=wx._marketGlbComp||[]).push([["pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index","comp","custom-wrapper"],{"0vqp":function(e,t){e.exports=require("@plato/tarojs/shared")},"3jax":function(e,t){e.exports=require("@plato/tarojs/components")},"6MEK":function(e,t,a){function c(e){var t=e,a=parseInt(t/1e3/60/60/24);t-=1e3*a*60*60*24;var c=("0"+parseInt(t/1e3/60/60)).slice(-2);t-=1e3*c*60*60;var s=("0"+parseInt(t/1e3/60)).slice(-2);return t-=1e3*s*60,{day:a,hour:c,minute:s,second:("0"+Math.ceil(t/1e3)).slice(-2)}}function s(e){var t=c(e),a=t.day,s=t.hour,o=t.minute,i=t.second;return"".concat(parseInt(a)?parseInt(a)+"天":"").concat(parseInt(s)?parseInt(s)+"小时":"").concat(parseInt(o)?parseInt(o)+"分":"").concat(parseInt(i)?parseInt(i)+"秒":"")}a.r(t),a("pM/v"),a("qIJj");var o=a("JKY5"),i=a("x+uP"),n=a("HaE+"),d=a("VTBJ"),r=a("ODXe"),l=a("3jax"),m=a("cDcd"),j=a("3ERX"),b=a.n(j),u=a("z88W"),p=a("iQMM"),_=a("guSr"),g=function(){var e=function(){};return b.a.getEnv()===b.a.ENV_TYPE.WEAPP&&(e=a("nFWt").goto),e}(),x=function(){var e=function(){};return b.a.getEnv()===b.a.ENV_TYPE.WEAPP&&(e=a("fRHZ").doLogin),e}(),w=a("NSwa"),h=(a("PoUE"),a("F5FC")),O=function(e){var t=e.redPacketData,a=e.closeDialog,c=e.securityCode;return Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"jdc-tabdialog__wrap jdc-pay__wrap jdc-pay__ing",children:[Object(h.jsx)(l.View,{className:"jdc-header__title success"}),Object(h.jsxs)(l.View,{className:"jdc-pay__content",children:[Object(h.jsx)(l.Text,{className:"jdc-pay__title",children:"请耐心等待红包到账"}),Object(h.jsx)(l.Text,{className:"jdc-paysec__title",children:'可在"我的-红包"中查看'}),Object(h.jsxs)(l.View,{className:"success_bg",children:[Object(h.jsxs)(l.View,{children:["¥",Object(h.jsx)(l.Text,{children:(null===t||void 0===t?void 0:t.hongBao)||0})]}),Object(h.jsx)(l.View,{children:"购物可抵现"})]}),Object(h.jsx)(l.View,{className:"pay-btn sure_btn","data-ptag":"{packageDetail.status == 2 ? '19':'23'}","data-name":"payIng",onClick:a,children:"我知道啦"}),Object(h.jsx)(l.View,{className:"jdc-paysec__tip",children:"若红包发放失败，系统将自动为您退款"})]}),c&&Object(h.jsxs)(l.View,{className:"jdc-tabdialog__code",children:["防伪码:",c]}),Object(h.jsx)(l.View,{"data-name":"payIng",className:"jdc-tabdialog__close",onClick:a})]})})},f=a("1OyB"),I=a("vuIU"),k=a("rePB"),N=a("VWz9"),y=a.n(N).a.init(),v="99011438",C=function(e){var t={};for(var a in e)t[a]=0===e[a]||"0"===e[a]||e[a]?e[a]:"-100";return t},V=new(function(){function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object(f.a)(this,e),Object(k.a)(this,"logUtil",void 0),Object(k.a)(this,"logUtilIns",void 0),Object(k.a)(this,"pageid",void 0),Object(k.a)(this,"channel",void 0),Object(k.a)(this,"floorId",void 0),console.log("ZwReport-params",t)}return Object(I.a)(e,[{key:"setCommonParam",value:function(e){var t=e.pageId,a=e.channel,c=e.floorId;this.pageid=t,this.channel=a,this.floorId=c}},{key:"exposure",value:function(e,t){var a={pageId:v+String(this.pageid).padStart(6,"0"),eid:e,eparam:Object(d.a)({id:this.pageid,floorid:this.floorId},C(Object(d.a)({channel:this.channel},t)))};null===y||void 0===y||y.exposure(a)}},{key:"click",value:function(e,t){var a={pageId:v+String(this.pageid).padStart(6,"0"),eid:e,eparam:Object(d.a)({id:this.pageid,floorid:this.floorId},C(Object(d.a)({channel:this.channel},t)))};null===y||void 0===y||y.click(a)}},{key:"order",value:function(e,t){null===y||void 0===y||y.order(Object(d.a)({pageId:v+String(this.pageid).padStart(6,"0"),eid:e},t))}}])}()),T={PAGEID:"W_jdgwxcx_glbmarket",PAGE_CODE:"99011438",INFLATEHB_EXPO_DEFFLOATING:"W_jdgwxcx_glbmarket_superwheel_Expo_defFloating",INFLATEHB_EXPO_RESFLOATING:"W_jdgwxcx_glbmarket_superwheel_Expo_resFloating",INFLATEHB_EXPO_TURNTABLE:"W_jdgwxcx_glbmarket_superwheel_Expo_turntable",INFLATEHB_CLICK_TURNTABLE:"W_jdgwxcx_glbmarket_superwheel_Click_turntable",INFLATEHB_EXPO_RESTOPAY:"W_jdgwxcx_glbmarket_superwheel_Expo_resToPay",INFLATEHB_EXPO_SUCHB:"W_jdgwxcx_glbmarket_superwheel_Expo_sucHB",INFLATEHB_CLICK_RESFLOATING:"W_jdgwxcx_glbmarket_superwheel_Click_resFloating",INFLATEHB_CLICK_DEFFLOATING:"W_jdgwxcx_glbmarket_superwheel_Click_defFloating",INFLATEHB_CLICK_RESTOPAY:"W_jdgwxcx_glbmarket_superwheel_Click_resToPay",INFLATEHB_CLICK_RULE:"W_jdgwxcx_glbmarket_superwheel_Click_rule",INFLATEHB_CLICK_HISTORY:"W_jdgwxcx_glbmarket_superwheel_Click_history",INFLATEHB_CLICK_SUCHB:"W_jdgwxcx_glbmarket_superwheel_Click_sucHB",INFLATEHB_EXPO_HBSENDING:"W_jdgwxcx_glbmarket_superwheel_Expo_HBsending",INFLATEHB_CLICK_HBSENDING:"W_jdgwxcx_glbmarket_superwheel_Click_HBsending",INFLATEHB_EXPO_HBFAILED:"W_jdgwxcx_glbmarket_superwheel_Expo_HBfailed",INFLATEHB_CLICK_HBFAILED:"W_jdgwxcx_glbmarket_superwheel_Click_HBfailed",INFLATEHB_EXPO_SALESKU:"W_jdgwxcx_glbmarket_superwheel_Expo_saleSku",INFLATEHB_SKU_SALESKU:"W_jdgwxcx_glbmarket_superwheel_Sku_saleSku",INFLATEHB_EXPO_COUPON:"W_jdgwxcx_glbmarket_superwheel_Expo_coupon",INFLATEHB_CLICK_COUPON:"W_jdgwxcx_glbmarket_superwheel_Click_coupon",INFLATEHB_EXPO_COUPONSKU:"W_jdgwxcx_glbmarket_superwheel_Expo_couponSku",INFLATEHB_SKU_COUPONSKU:"W_jdgwxcx_glbmarket_superwheel_Sku_couponSku",INFLATEHB_CART_COUPONSKU:"W_jdgwxcx_glbmarket_superwheel_Cart_couponSku",INFLATEHB_EXPO_HBSKU:"W_jdgwxcx_glbmarket_superwheel_Expo_HBSku",INFLATEHB_SKU_HBSKU:"W_jdgwxcx_glbmarket_superwheel_Sku_HBSku",INFLATEHB_CLICK_MOREHBSKU:"W_jdgwxcx_glbmarket_superwheel_Click_moreHBSku"},S=(a("cNWv"),"applet_QNPHbAya"),E=function(e){var t,a,c=e.tabData,s=e.glbConfig,o=e.closeDialog,i=e.rewardData,n=e.query,j=e.pageId,p=e.activityId,g=Object(m.useState)(""),f=Object(r.a)(g,2),I=f[0],k=f[1],N=Object(m.useState)(!1),y=Object(r.a)(N,2),v=y[0],C=y[1],E=Object(m.useState)(!1),F=Object(r.a)(E,2),B=F[0],H=F[1],A=Object(m.useState)(!1),R=Object(r.a)(A,2),P=R[0],D=R[1],L=Object(m.useState)(!1),W=Object(r.a)(L,2),U=W[0],q=W[1],K=Object(m.useState)(null),M=Object(r.a)(K,2),X=M[0],G=M[1],z=Object(m.useState)(null),$=Object(r.a)(z,2),J=$[0],Y=$[1],Q=Object(m.useState)(!1),Z=Object(r.a)(Q,2),ee=Z[0],te=Z[1],ae=!0;Object(m.useEffect)(function(){var t;"payHidden"==e.showKey&&(V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_resToPay",{activityid:p,num:null===i||void 0===i||null===(t=i.pointReward)||void 0===t?void 0:t.point}),H(!0)),"payIng"==e.showKey&&D(!0)},[e.showKey]);var ce=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";try{var t=(i||{}).skuId,a=void 0===t?"":t,c=(i||{}).pointReward,s=void 0===c?{}:c,o=i.costAmount||s.costAmount||0,d=i.rewardMultiple||s.point||0,r={};a&&o&&d&&(r[a]=1,V.order("W_jdgwxcx_glbmarket_superwheel_Click_resToPay",{eparam:{num:d||1,activityid:p,channel:n.channel||"",id:j},orderList:r,orderid:e,total:o}))}catch(e){console.log(e)}},se=function(e){k(null===e||void 0===e?void 0:e.securityCode),3==(null===e||void 0===e?void 0:e.status)&&C(!0),4==(null===e||void 0===e?void 0:e.status)&&q(!0),[3,4].indexOf(null===e||void 0===e?void 0:e.status)<0&&D(!0)},oe=function(e){_.a.getSendResult({orderId:e.orderId,projectId:p}).then(function(e){"string"==typeof e?(Object(u.draCustomErrorReport)({opId:14,pageId:j,floorId:s.floorId,type:3,activityId:p,message:e||"支付失败"}),b.a.showToast({icon:"none",title:e})):e.data?(3==e.data.status?V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_sucHB",{activityid:p,num:i.pointReward.point,is_success:1,hbId:e.data.hbId,redbag:e.data.hongBao,hbactId:"",skuid:i.skuId}):4==e.data.status?V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_HBfailed",{activityid:p,num:i.pointReward.point,redbag:e.data.hongBao,skuid:i.skuId}):V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_HBsending",{activityid:p,num:i.pointReward.point,redbag:e.data.hongBao,skuid:i.skuId}),_.a.getPromotionList({projectId:p}).then(function(t){0===t.code&&0===t.subCode&&t.data&&t.data.promotionSkuInfos&&t.data.promotionSkuInfos.length>=5?(G(Object(d.a)({},e.data)),Y(t.data),se(e.data)):(G(Object(d.a)({},e.data)),se(e.data))}).catch(function(){G(Object(d.a)({},e.data)),se(e.data)})):Object(u.draCustomErrorReport)({opId:14,pageId:j,floorId:s.floorId,type:4,activityId:p,message:"支付未返回data:subCode-".concat(e.subCode)})})},ie=function(){var e;V.click("W_jdgwxcx_glbmarket_superwheel_Click_sucHB",{activityid:p,num:null===i||void 0===i||null===(e=i.pointReward)||void 0===e?void 0:e.point}),C(!1),o()},ne=function(){var e;V.click("W_jdgwxcx_glbmarket_superwheel_Click_HBfailed",{activityid:p,num:null===i||void 0===i||null===(e=i.pointReward)||void 0===e?void 0:e.point}),q(!1),o()};return Object(h.jsxs)(h.Fragment,{children:[B&&Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"jdc-tabdialog__wrap jdc-tabdialogpay__wrap",children:[c.hitUmc?Object(h.jsx)(l.View,{className:"jdc-header__title no_bg",children:Object(h.jsx)(l.View,{className:"jdc-header__title-txt",style:{paddingTop:"100rpx"},children:"巨额红包机会只有一次！"})}):Object(h.jsxs)(l.View,{className:"jdc-header__title no_bg",children:[Object(h.jsxs)(l.View,{className:"jdc-header__title-top",children:[Object(h.jsx)(l.Image,{className:"common_star_1",src:"https://img12.360buyimg.com/img/s55x61_jfs/t1/175527/2/28645/5109/620f6df2E5649eabe/1d23187659147078.png",mode:"aspectFit"}),Object(h.jsx)(l.View,{className:"jdc-header__title-txt",children:s.payDialogTitle||"手气最佳"}),Object(h.jsx)(l.Image,{className:"common_star_1",src:"https://img12.360buyimg.com/img/s55x61_jfs/t1/175527/2/28645/5109/620f6df2E5649eabe/1d23187659147078.png",mode:"aspectFit"})]}),Object(h.jsx)(l.View,{className:"jdc-header__title-txt",children:s.payDialogSecondTitle||"支付1分 获得翻倍红包"})]}),Object(h.jsxs)(l.View,{className:"jdc-tabdialog-pay__content",children:[Object(h.jsx)(l.View,{className:"arrow"}),Object(h.jsx)(l.View,{className:"money",children:Object(h.jsx)(l.Text,{children:(null===i||void 0===i||null===(t=i.pointReward)||void 0===t?void 0:t.costAmount)||"0.01"})}),Object(h.jsx)(l.View,{className:"reward-bg"}),Object(h.jsx)(l.View,{className:"reward-bg-start"}),Object(h.jsx)(l.View,{className:"reward",children:Object(h.jsxs)(l.View,{className:"none_show",children:[Object(h.jsx)(l.Text,{children:(null===i||void 0===i||null===(a=i.pointReward)||void 0===a?void 0:a.point)||"翻"}),"倍"]})})]}),Object(h.jsx)(l.View,{className:"pay-btn",onClick:function(){var e;Object(u.draCustomInitReport)({opId:14}),ae&&(ae=!1,V.click("W_jdgwxcx_glbmarket_superwheel_Click_resToPay",{activityid:p,num:null===i||void 0===i||null===(e=i.pointReward)||void 0===e?void 0:e.point,skuid:c.skuId}),_.a.orderForm({projectId:p,hitUmc:c.hitUmc}).then(function(e){102==e.subCode?(ae=!0,x({loginColor:{biz:"signcomponent"}})):0==e.code&&0==e.subCode?(ce(e.data.orderId),Object(w.requestPay)(S,e.data.orderId,!1,function(t){console.log("requestPay: ",t),ae=!0,t?(console.log("requestPay: ",t),"requestPayment:fail cancel"==t.errMsg||(Object(u.draCustomErrorReport)({opId:14,pageId:j,floorId:s.floorId,type:2,activityId:p,errno:t.errno||0,message:t.errMsg||(t.msg?t.msg:"支付失败，请重试")}),b.a.showToast({title:t&&t.msg?t.msg:"支付失败，请重试",icon:"none"}))):(oe(e.data),H(!1))})):(ae=!0,b.a.showToast({title:c.hitUmc?"奖品已过期，请重新抽奖":e.message||"哎哟，红包溜走了！",icon:"none"}),o(),Object(u.draCustomErrorReport)({opId:14,pageId:j,floorId:s.floorId,type:1,activityId:p,message:e.message||"下单异常"}))}))},children:"立即支付翻倍"}),Object(h.jsx)(l.View,{className:"pay-text",children:"支付后不可退换噢"}),Object(h.jsx)(l.View,{"data-name":"payHidden",className:"jdc-tabdialog__close",onClick:function(){H(!1),o(!0)}})]})}),P&&Object(h.jsx)(O,{closeDialog:function(){var e;V.click("W_jdgwxcx_glbmarket_superwheel_Click_HBsending",{activityid:p,num:null===i||void 0===i||null===(e=i.pointReward)||void 0===e?void 0:e.point}),D(!1),o(!0)},redPacketData:X,securityCode:I}),v&&Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"jdc-tabdialog__wrap jdc-pay__wrap success__wrap",children:[Object(h.jsx)(l.View,{className:"jdc-header__title success"}),Object(h.jsx)(l.View,{className:"reward-bg-start"}),Object(h.jsxs)(l.View,{className:"jdc-tabdialog-pay__content success_content",children:[Object(h.jsx)(l.View,{children:"已翻倍"}),Object(h.jsxs)(l.View,{children:["¥",Object(h.jsx)(l.Text,{children:null===X||void 0===X?void 0:X.hongBao})]}),Object(h.jsx)(l.View,{children:"当前页面购物可用"})]}),!!J&&Object(h.jsx)(l.View,{className:"pay-btn",onClick:function(){var e;V.click("W_jdgwxcx_glbmarket_superwheel_Click_sucHB",{activityid:p,num:null===i||void 0===i||null===(e=i.pointReward)||void 0===e?void 0:e.point}),C(!1),te(!0)},children:c.timeCycle?c.timeCycle+"小时内购物可抵":"购物可抵现"}),!J&&Object(h.jsx)(l.View,{className:"pay-btn","data-ptag":"16","data-name":"paySuccess",onClick:ie,children:c.timeCycle?c.timeCycle+"小时内购物可抵":"去买买买"}),I&&Object(h.jsxs)(l.View,{className:"jdc-tabdialog__code",children:["防伪码:",I]}),Object(h.jsx)(l.View,{"data-name":"paySuccess",className:"jdc-tabdialog__close",onClick:ie})]})}),U&&Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"jdc-tabdialog__wrap jdc-pay__wrap jdc-pay__fail",children:[Object(h.jsxs)(l.View,{className:"jdc-pay__content",children:[Object(h.jsx)(l.Text,{className:"jdc-pay__title",children:"红包发完啦！"}),Object(h.jsx)(l.Text,{className:"jdc-pay__title",children:"将在24小时内为您退款哦"}),Object(h.jsxs)(l.View,{className:"fail_bg",children:["¥",Object(h.jsx)(l.Text,{children:(null===X||void 0===X?void 0:X.refund)||0}),Object(h.jsx)(l.View,{className:"wechat"})]}),Object(h.jsx)(l.View,{"data-name":"payFail","data-ptag":"17",className:"pay-btn sure_btn",onClick:ne,children:"我知道啦"})]}),Object(h.jsx)(l.View,{"data-name":"payFail",className:"jdc-tabdialog__close",onClick:ne})]})}),ee&&Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"coupon_reward-wrap",children:[Object(h.jsx)("redPacketSkuDialog",{list:Object(d.a)(Object(d.a)({},s),{},{activeId:p}),query:n||{},pageId:j,redPacketSkuShow:ee,redPacketSkuData:J,StreamConstants:T}),Object(h.jsx)(l.View,{className:"coupon_reward_close","data-name":"redPacketSkuShow",onClick:function(){te(!1),o()}}),I&&Object(h.jsxs)(l.View,{className:"jdc-tabdialog__code coupon_reward_code",children:["防伪码:",I]})]})})]})},F=(a("T3cT"),function(e){var t=e.skuShow,a=e.tabData,c=e.rewardData,s=e.activityId,o=e.closeBoxShow,i=function(e){var t;V.click("W_jdgwxcx_glbmarket_superwheel_Sku_saleSku",{activityid:s,product_id:null===c||void 0===c||null===(t=c.promotionSkuReward)||void 0===t?void 0:t.productId,skuid:e}),g("/pages/item/detail/detail",{sku:e})};return t?c&&c.promotionSkuReward?Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"boxdialog boxdialog_open",children:[a.timeCycle?Object(h.jsxs)(l.View,{children:[Object(h.jsx)(l.View,{class:"boxdialog_cycleMainTitle",children:"获得限时低价福利"}),Object(h.jsxs)(l.View,{class:"boxdialog_cycleSecTitle",children:[a.timeCycle,"小时后可再抽一次哦"]})]}):Object(h.jsx)(l.Image,{className:"boxdialog_title",src:"https://img13.360buyimg.com/imagetools/jfs/t1/213453/39/10660/26758/61dff72aE76b41dac/02a54eec8ea52d31.png",mode:"aspectFit"}),Object(h.jsx)(l.View,{className:"gift_gif",children:Object(h.jsx)(l.Image,{src:"https://img11.360buyimg.com/imagetools/jfs/t1/136600/7/20740/138208/61e7c706Ef46ffccb/7977f14a31582a32.gif"})}),Object(h.jsxs)(l.View,{className:"boxdialog_sku_wrap",children:[Object(h.jsx)(l.Image,{className:"boxdialog_sku",src:c.promotionSkuReward.promotionSkuImgUrl||"https://img11.360buyimg.com/imagetools/jfs/t1/158932/20/25829/10682/61e7a475E06030e5a/8e7078226b7095ad.png","data-ptag":"23",onClick:i.bind(this,c.promotionSkuReward.promotionSkuId)}),Object(h.jsx)(l.View,{className:"boxdialog_sku_title",children:c.promotionSkuReward.promotionSkuName||"特惠好物"}),Object(h.jsx)(l.View,{className:"boxdialog_tosku","data-ptag":"23",onClick:i.bind(this,c.promotionSkuReward.promotionSkuId),children:Object(h.jsxs)(l.View,{className:"boxdialog_tosku_text",children:[Object(h.jsx)(l.Text,{className:"boxdialog_tosku_tip",children:"专享价"}),Object(h.jsx)(l.Text,{className:"boxdialog_tosku_price_tip",children:"¥"}),1*c.promotionSkuReward.promotionSkuPrice>0&&Object(h.jsx)(l.Text,{className:"boxdialog_tosku_price_int",children:(c.promotionSkuReward.promotionSkuPrice+"").split(".")[0]}),1*c.promotionSkuReward.promotionSkuPrice>0&&Object(h.jsx)(l.Text,{className:"boxdialog_tosku_price_float",children:(c.promotionSkuReward.promotionSkuPrice+"").split(".")[1]?".".concat((c.promotionSkuReward.promotionSkuPrice+"").split(".")[1]):""}),1*c.promotionSkuReward.promotionSkuPrice<=0&&Object(h.jsx)(l.Text,{children:"暂无报价"})]})}),Object(h.jsxs)(l.View,{className:"boxdialog_tip",children:[!a.timeCycle&&Object(h.jsx)(l.Image,{src:"https://img12.360buyimg.com/img/s48x59_jfs/t1/109412/1/18490/4114/61502481Eb7ce3f76/0524f25267698899.png",mode:"aspectFit"}),Object(h.jsx)(l.Text,{children:"机会仅此1次"})]}),Object(h.jsx)(l.View,{"data-name":"boxShow","data-ptag":"24","data-sku":"{rewardData.promotionSkuId||''}",className:"boxdialog_sku_close jdc-tabdialog__close",onClick:o})]}),Object(h.jsx)(l.View,{className:"boxdialog_circle"}),Object(h.jsx)(l.View,{className:"boxdialog_clight"}),Object(h.jsxs)(l.View,{className:"boxdialog_righthands",children:[Object(h.jsx)(l.Image,{className:"topImg",src:"https://img14.360buyimg.com/imagetools/jfs/t1/106708/5/21148/6445/61dff7d4E07adb239/7b403e068aae316c.png"}),Object(h.jsx)(l.Image,{className:"bottomImg",src:"https://img10.360buyimg.com/imagetools/jfs/t1/141437/37/26340/6647/61dff7d5E0e39f9f2/03c6628bbe84e5c3.png"})]}),Object(h.jsxs)(l.View,{className:"boxdialog_lefthands",children:[Object(h.jsx)(l.Image,{className:"topImg",src:"https://img10.360buyimg.com/imagetools/jfs/t1/145553/10/21297/6872/61dff7d5E80a854a2/e465a3259e44f7a0.png"}),Object(h.jsx)(l.Image,{className:"bottomImg",src:"https://img12.360buyimg.com/imagetools/jfs/t1/98577/15/20685/7632/61dff7d5E8fe5ac08/70748f1488ecf4af.png"})]})]})}):null:Object(h.jsx)(l.View,{className:"jdc-tabdialog",children:Object(h.jsxs)(l.View,{className:"boxdialog boxdialog_notopen",children:[Object(h.jsx)(l.View,{className:"boxdialog_light",children:Object(h.jsx)(l.Image,{className:"boxdialog_light_img",src:"https://img13.360buyimg.com/imagetools/jfs/t1/220121/9/10744/30959/61dff588E618b021a/d3954a715cfba16c.png",mode:"widthFix"})}),Object(h.jsx)(l.Image,{className:"boxdialog_title",src:"https://img13.360buyimg.com/imagetools/jfs/t1/213453/39/10660/26758/61dff72aE76b41dac/02a54eec8ea52d31.png",mode:"aspectFit"}),Object(h.jsx)(l.Image,{className:"boxdialog_gift",src:"https://img14.360buyimg.com/imagetools/jfs/t1/160298/6/26395/52589/61dff76fE2f422558/e177cc135ac47036.png",mode:"aspectFit"}),Object(h.jsx)(l.Image,{className:"boxdialog_star",src:"https://img14.360buyimg.com/imagetools/jfs/t1/85872/24/21096/19358/61dff77eEdd38acb2/f13e387e5beb0d3e.png",mode:"aspectFit"}),Object(h.jsx)(l.View,{"data-name":"boxShow",className:"jdc-tabdialog__close boxdialog_box_close",onClick:o})]})})});a("tQK6");var B="jdc_super_com_turn_tab_click",H=[0,-60,-117,-180,-240],A=31,R=2160,P="jdc_superTab_guide",D=function(e){var t=e.tabData,a=e.superTabData,c=e.glbConfig,o=e.query,i=e.pageId,n=e.reloadPage,j=e.gotoSuperTab,g=t||{},w=g.rewardMultiple,O=g.costAmount,f=g.loginFlag,I=c.freeActId,k=c.guideImg,N=Object(m.useState)(A),y=Object(r.a)(N,2),v=y[0],C=y[1],S=Object(m.useState)(),R=Object(r.a)(S,2),D=R[0],L=R[1],W=Object(m.useState)(""),U=Object(r.a)(W,2),q=U[0],K=U[1],M=Object(m.useState)(!1),X=Object(r.a)(M,2),G=X[0],z=X[1],$=Object(m.useState)(!1),J=Object(r.a)($,2),Y=J[0],Q=J[1],Z=Object(m.useState)(""),ee=Object(r.a)(Z,2),te=ee[0],ae=ee[1],ce=Object(m.useState)(!1),se=Object(r.a)(ce,2),oe=se[0],ie=se[1],ne=Object(m.useState)(!(!w||!O)),de=Object(r.a)(ne,2),re=de[0],le=de[1],me=Object(m.useState)(!1),je=Object(r.a)(me,2),be=je[0],ue=je[1],pe=Object(m.useState)(!1),_e=Object(r.a)(pe,2),ge=_e[0],xe=_e[1],we=Object(m.useState)(!1),he=Object(r.a)(we,2),Oe=he[0],fe=he[1],Ie=Object(m.useRef)(!1);Object(m.useEffect)(function(){w&&O?(L(Object(d.a)(Object(d.a)({},t),{},{pointReward:{costAmount:t.costAmount,point:t.rewardMultiple}})),le(!0)):le(!1)},[JSON.stringify(t)]),Object(m.useEffect)(function(){Object(p.get)(B,null).then(function(e){e&&Date.now()<e&&ue(!0)}),t.timeCycle&&k&&Object(p.get)(P+i,null).then(function(e){e&&Date.now()<e?xe(!1):(xe(!0),Object(p.set)(P+i,(new Date).setHours(24,0,0,0),{expire:"30d"}),setTimeout(function(){xe(!1)},2e3))})},[]);var ke=function(e){if(Ie.current)return!1;Ie.current=!0,Object(u.draCustomInitReport)({opId:13}),e.stopPropagation();var o=new Date(Number(t.cycleRewardTime||0)+60*(t.timeCycle||0)*60*1e3).getTime()-(new Date).getTime();if(t.timeCycle&&o>0){var d=s(o);b.a.showToast({icon:"none",title:"".concat(d,a?"后可再抽一次，先去开启超级转盘吧！":"后可再抽一次"),duration:2e3})}else Object(p.set)(B,(new Date).setHours(24,0,0,0),{expire:"30d"}),C(2191),ue(!0),V.click("W_jdgwxcx_glbmarket_superwheel_Click_draw",{type:1,activityid:null===c||void 0===c?void 0:c.freeActId,touchstone_expids:t.burriedExpLabel}),_.a.joinActivity({projectId:I,hitUmc:t.hitUmc,hitStone:t.hitStone}).then(function(e){var a=0;-1==e.code||102==e.subCode||[0,2e3].indexOf(e.subCode)<0?102==e.subCode?x({loginColor:{biz:"signcomponent"}}):2e3!=e.subCode&&setTimeout(function(){C(A),b.a.showToast({title:e&&e.message?e.message:"哦豁，本次未中奖",icon:"none"}),n&&n()},2e3):e.data?(a=(t.rewardConfigList||[]).findIndex(function(t){return t.rewardId==e.data.rewardId}),C(2520+(-1==a?-300:H[a])),2e3==e.subCode?(setTimeout(function(){b.a.showToast({title:t.timeCycle?"您未中奖 ".concat(t.timeCycle,"小时后可再抽一次哟"):"很遗憾，没有中奖哦",icon:"none"})},2e3),setTimeout(function(){C(A),n&&n()},3500)):setTimeout(function(){if(L(e.data),1==e.data.rewardType)K("payHidden");else if(2==e.data.rewardType){var t,a;V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_saleSku",{activityid:c.freeActId,product_id:null===e||void 0===e||null===(t=e.data)||void 0===t||null===(t=t.promotionSkuReward)||void 0===t?void 0:t.productId,skuid:null===e||void 0===e||null===(a=e.data)||void 0===a||null===(a=a.promotionSkuReward)||void 0===a?void 0:a.promotionSkuId}),Q(!1),z(!0),setTimeout(function(){Q(!0)},1e3)}else 3==e.data.rewardType&&(ae(e.data.securityCode),ie(!0));setTimeout(function(){C(A),n&&n()},500)},2500)):Object(u.draCustomErrorReport)({opId:13,pageId:i,floorId:c.floorId,type:1,code:e.code,subCode:e.subCode,activityId:I,message:e.message}),setTimeout(function(){Ie.current=!1},2500)}).catch(function(e){Object(u.draCustomErrorReport)({opId:13,pageId:i,floorId:c.floorId,type:2,activityId:I,message:"catch到".concat(e.message)});C(2220),setTimeout(function(){b.a.showToast({title:"很遗憾，没有中奖哦",icon:"none"}),setTimeout(function(){C(A),Ie.current=!1},500)},2e3)})},Ne=function(e){e.stopPropagation(),K("payHidden"),V.click("W_jdgwxcx_glbmarket_superwheel_Click_pay",{type:1,activityid:null===c||void 0===c?void 0:c.freeActId,num:null===t||void 0===t?void 0:t.rewardMultiple,skuid:null===t||void 0===t?void 0:t.skuId})},ye=function(){fe(!0),n&&n(),b.a.nextTick(function(){setTimeout(function(){fe(!1)},200)})};return Object(h.jsxs)(l.View,{className:"jdc-tab_wrap",children:[ge&&Object(h.jsx)(l.Image,{className:"jdc-tab_guide",src:k}),Object(h.jsx)(l.View,{className:"jdc-tab_content",id:"jdcTabContent",style:{transform:"rotate(".concat(v,"deg)"),backgroundImage:"url(".concat(c.freeBg||"https://img10.360buyimg.com/imagetools/jfs/t1/51771/31/21226/33175/63c0f22aF2983a13e/9a588fa032fe9082.png",")"),transition:2191==v?"all 6s linear":v==A?"all 0s ease-in-out":"all 1s linear"},children:Object(h.jsxs)(l.View,{className:"jdc-tab_pan ".concat(t.remainTimes>0&&re?"lock":""),children:[(t.rewardConfigList||[]).map(function(e,t){return Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item",children:[1===e.rewardType&&Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:e.rewardName||"??倍红包"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:e.iconUrl||"https://img14.360buyimg.com/imagetools/jfs/t1/209248/26/29354/4776/63abddc0Fdea3f7cd/ed6023b0af990ffa.png",mode:"aspectFit"})]}),2===e.rewardType&&Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:e.rewardName||"今日特价"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:e.iconUrl||"https://img11.360buyimg.com/imagetools/jfs/t1/167149/27/33309/5778/63abddc0F6f66d46f/1499708d59646447.png",mode:"aspectFit"})]}),3===e.rewardType&&Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:e.rewardName||"超值优惠券"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:e.iconUrl||"https://img11.360buyimg.com/imagetools/jfs/t1/104502/7/34662/5787/63abddc1Ff8655f33/2831c6155895f33d.png",mode:"aspectFit"})]})]},e.rewardId)}),Object(h.jsx)(l.View,{className:"jdc-tab_pan_item",children:Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:"谢谢参与"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:"https://img11.360buyimg.com/imagetools/jfs/t1/110822/36/32201/5382/63abddc1F629ef973/041bb9f34b211891.png",mode:"aspectFit"})]})})]})}),t.timeCycle?Object(h.jsx)(h.Fragment,{children:2==t.orderStatus?Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_lock",src:"https://img11.360buyimg.com/imagetools/jfs/t1/146448/25/33834/2740/63b4ea8dF860ea40f/2a30cfd62c2d2397.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop",children:[Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_pop_left",children:"支付成功 翻倍红包正在发放中"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop_right",onClick:ye,children:[Oe?Object(h.jsx)(l.View,{className:"jdc-product-loading"}):null,"刷新",Oe?Object(h.jsx)("text",{children:"中"}):null]})]})]}):re?Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",onClick:Ne,children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_lock",src:"https://img11.360buyimg.com/imagetools/jfs/t1/146448/25/33834/2740/63b4ea8dF860ea40f/2a30cfd62c2d2397.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop",children:[Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop_left",children:["恭喜你抽中",Object(h.jsxs)(l.Text,{style:"color: #FF0026",children:[t.rewardMultiple,"倍"]}),"红包",Object(h.jsx)(l.View,{children:"支付后获得翻倍红包"})]}),Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_pop_right",onClick:Ne,children:"去支付"})]})]}):Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",onClick:ke,children:[Object(h.jsx)(l.Image,{style:{paddingTop:"92rpx"},className:"jdc-tab_content_btn_text",src:"https://img13.360buyimg.com/imagetools/jfs/t1/112352/5/34133/6840/63b54291Fad3e2b70/17c03f276ee01d9b.png",mode:"aspectFit"}),!be&&Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_hand",src:"https://img12.360buyimg.com/imagetools/jfs/t1/8602/7/20654/7137/63abddc9F9e67e402/ea554e45e74cac0a.png",mode:"aspectFit"})]})}):Object(h.jsxs)(h.Fragment,{children:[2!=t.orderStatus&&t.remainTimes>0&&!re&&Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",onClick:ke,children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_text",src:"https://img13.360buyimg.com/imagetools/jfs/t1/112352/5/34133/6840/63b54291Fad3e2b70/17c03f276ee01d9b.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_time",children:["剩余",Object(h.jsx)(l.Text,{style:"color:#FFDF95;",children:t.remainTimes}),"次"]}),!be&&Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_hand",src:"https://img12.360buyimg.com/imagetools/jfs/t1/8602/7/20654/7137/63abddc9F9e67e402/ea554e45e74cac0a.png",mode:"aspectFit"})]}),2!=t.orderStatus&&t.remainTimes>0&&re&&Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",onClick:Ne,children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_lock",src:"https://img11.360buyimg.com/imagetools/jfs/t1/146448/25/33834/2740/63b4ea8dF860ea40f/2a30cfd62c2d2397.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop",children:[Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop_left",children:["恭喜你抽中",Object(h.jsxs)(l.Text,{style:"color: #FF0026",children:[t.rewardMultiple,"倍"]}),"红包",Object(h.jsx)(l.View,{children:"支付后获得翻倍红包"})]}),Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_pop_right",onClick:Ne,children:"去支付"})]})]}),2==t.orderStatus&&Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_lock",src:"https://img11.360buyimg.com/imagetools/jfs/t1/146448/25/33834/2740/63b4ea8dF860ea40f/2a30cfd62c2d2397.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop",children:[Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_pop_left",children:"支付成功 翻倍红包正在发放中"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop_right",onClick:ye,children:[Oe?Object(h.jsx)(l.View,{className:"jdc-product-loading"}):null,"刷新",Oe?Object(h.jsx)("text",{children:"中"}):null]})]})]}),2!=t.orderStatus&&t.remainTimes<=0&&(!a||a.maxPop)&&f&&Object(h.jsx)(l.View,{className:"jdc-tab_content_btn disabled",children:Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_notime",children:"抽奖次数已用完"})}),2!=t.orderStatus&&(t.remainTimes<=0&&a&&!a.maxPop||!f)&&Object(h.jsx)(l.View,{className:"jdc-tab_content_btn",onClick:function(){if(f){if(t.timeCycle){var e=s(new Date(Number(t.cycleRewardTime||0)+60*(t.timeCycle||0)*60*1e3).getTime()-(new Date).getTime());b.a.showToast({icon:"none",title:c.superFlag?"".concat(e,"后可再抽一次，先去开启超级转盘吧！"):"".concat(e,"后可再抽一次"),duration:2e3})}else b.a.showToast({icon:"none",title:"免费次数已用完，快去开启超级转盘",duration:2e3});setTimeout(function(){j()},2e3)}else x({loginColor:{biz:"signcomponent"}}).then(function(){b.a.showToast({icon:"none",title:"哎呀来晚了，今天的奖品抢完了~"}),n&&n()})},children:Object(h.jsx)(l.Image,{style:{paddingTop:"92rpx"},className:"jdc-tab_content_btn_text",src:"https://img13.360buyimg.com/imagetools/jfs/t1/112352/5/34133/6840/63b54291Fad3e2b70/17c03f276ee01d9b.png",mode:"aspectFit"})})]}),q&&D&&Object(h.jsx)(E,{closeDialog:function(e){K(""),le(e),n&&n()},glbConfig:c,showKey:q,query:o,pageId:i,tabData:t,rewardData:D,activityId:c.freeActId}),G&&Object(h.jsx)(F,{skuShow:Y,tabData:t,rewardData:D,closeBoxShow:function(){z(!1),Q(!1)},activityId:c.freeActId}),oe&&Object(h.jsx)(l.View,{className:"com-tabdialog",children:Object(h.jsxs)(l.View,{className:"coupon_reward-wrap",children:[Object(h.jsx)(l.View,{className:"coupon_reward_close","data-name":"couponRewardShow",onClick:function(){ie(!1)}}),Object(h.jsx)("couponDialog",{list:Object(d.a)(Object(d.a)({},c),{},{activeId:c.freeActId}),query:o||{},pageId:i,couponRewardShow:oe,couponRewardData:D.couponReward,StreamConstants:T,payDetailData:t}),te&&Object(h.jsxs)(l.View,{className:"jdc-tabdialog__code coupon_reward_code",children:["防伪码:",te]})]})})]})},L=(a("tLZh"),"jdc_super_super_turn_tab_click"),W=b.a.getApp(),U=[0,-60,-117,-180,-240],q=31,K=2160,M=function(e){var t=e.tabData,a=e.glbConfig,c=e.query,s=e.pageId,o=e.reloadPage,i=t.rewardMultiple,n=t.costAmount,j=t.loginFlag,g=a.superActId,w=Object(m.useState)(q),O=Object(r.a)(w,2),f=O[0],I=O[1],k=Object(m.useState)(),N=Object(r.a)(k,2),y=N[0],v=N[1],C=Object(m.useState)(""),S=Object(r.a)(C,2),B=S[0],H=S[1],A=Object(m.useState)(!1),R=Object(r.a)(A,2),P=R[0],D=R[1],K=Object(m.useState)(!1),M=Object(r.a)(K,2),X=M[0],G=M[1],z=Object(m.useState)(""),$=Object(r.a)(z,2),J=$[0],Y=$[1],Q=Object(m.useState)(!1),Z=Object(r.a)(Q,2),ee=Z[0],te=Z[1],ae=Object(m.useState)(!(!i||!n)),ce=Object(r.a)(ae,2),se=ce[0],oe=ce[1],ie=Object(m.useState)(!1),ne=Object(r.a)(ie,2),de=ne[0],re=ne[1],le=t.rewardConfigList||[],me=Object(m.useState)(!1),je=Object(r.a)(me,2),be=je[0],ue=je[1],pe=Object(m.useRef)(!1);Object(m.useEffect)(function(){i&&n?(v(Object(d.a)(Object(d.a)({},t),{},{pointReward:{costAmount:t.costAmount,point:t.rewardMultiple}})),oe(!0)):oe(!1)},[JSON.stringify(t)]),Object(m.useEffect)(function(){Object(p.get)(L,null).then(function(e){e&&Date.now()<e&&re(!0)})},[]);var _e=function(e){e.stopPropagation(),V.click("W_jdgwxcx_glbmarket_superwheel_Click_pay",{type:2,activityid:null===a||void 0===a?void 0:a.superActId,num:null===t||void 0===t?void 0:t.rewardMultiple,skuid:null===t||void 0===t?void 0:t.skuId}),H("payHidden")};return Object(h.jsxs)(l.View,{className:"jdc-super-tab_wrap",children:[Object(h.jsx)(l.View,{children:Object(h.jsx)(l.View,{className:"jdc-tab_content_wrap",style:{backgroundImage:"url(".concat(a.superBg||"https://img10.360buyimg.com/imagetools/jfs/t1/105187/22/22259/27948/63c0efefFd67f6be7/845f28d68c9daa9d.png",")")},children:Object(h.jsx)(l.View,{className:"jdc-tab_content",id:"jdcTabContent",style:{transform:"rotate(".concat(f,"deg)"),backgroundImage:"url(".concat(a.superBgInner||"https://img11.360buyimg.com/imagetools/jfs/t1/74511/9/23781/63301/63c0efeeF14875d5d/28dce4968ef6b338.png",")"),transition:2191==f?"all 6s linear":f==q?"all 0s ease-in-out":"all 1s linear"},children:Object(h.jsxs)(l.View,{className:"jdc-tab_pan  ".concat(t.remainTimes>0&&se?"lock":""),children:[le.map(function(e,t){return Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item",children:[1===e.rewardType&&Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:e.rewardName||"??倍红包"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:e.iconUrl||"https://img14.360buyimg.com/imagetools/jfs/t1/209248/26/29354/4776/63abddc0Fdea3f7cd/ed6023b0af990ffa.png",mode:"aspectFit"})]}),2===e.rewardType&&Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:e.rewardName||"今日特价"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:e.iconUrl||"https://img11.360buyimg.com/imagetools/jfs/t1/167149/27/33309/5778/63abddc0F6f66d46f/1499708d59646447.png",mode:"aspectFit"})]}),3===e.rewardType&&Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:e.rewardName||"超值优惠券"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:e.iconUrl||"https://img11.360buyimg.com/imagetools/jfs/t1/104502/7/34662/5787/63abddc1Ff8655f33/2831c6155895f33d.png",mode:"aspectFit"})]})]},e.rewardId)}),Object(h.jsx)(l.View,{className:"jdc-tab_pan_item",children:Object(h.jsxs)(l.View,{className:"jdc-tab_pan_item_inner",children:[Object(h.jsx)(l.View,{className:"jdc-tab_pan_item_name",children:"谢谢参与"}),Object(h.jsx)(l.Image,{className:"jdc-tab_pan_item_img",src:"https://img11.360buyimg.com/imagetools/jfs/t1/110822/36/32201/5382/63abddc1F629ef973/041bb9f34b211891.png",mode:"aspectFit"})]})})]})})})}),2!=t.orderStatus&&t.remainTimes>0&&!se&&Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",onClick:function(e){if(pe.current)return!1;pe.current=!0,Object(u.draCustomInitReport)({opId:13,pageId:s,floorId:a.floorId,activityId:g}),e.stopPropagation(),Object(p.set)(L,(new Date).setHours(24,0,0,0),{expire:"30d"}),re(!0),I(2191),V.click("W_jdgwxcx_glbmarket_superwheel_Click_draw",{type:2,activityid:null===a||void 0===a?void 0:a.superActId}),_.a.joinActivity({projectId:g}).then(function(e){console.log("膨胀红包 joinActivity接口: ",e);var t=0;-1==e.code||102==e.subCode||[0,2e3].indexOf(e.subCode)<0?(Object(u.draCustomErrorReport)({opId:13,pageId:s,floorId:a.floorId,type:1,code:e.code,subCode:e.subCode,activityId:g,message:"".concat(e.message)}),102==e.subCode?x({loginColor:{biz:"signcomponent"}}):2e3!=e.subCode&&setTimeout(function(){I(q),b.a.showToast({title:e&&e.message?e.message:"哦豁，本次未中奖",icon:"none"}),o&&o()},2e3)):e.data?(t=(le||[]).findIndex(function(t){return t.rewardId==e.data.rewardId}),I(2520+(-1==t?-300:U[t])),-1==t?(setTimeout(function(){b.a.showToast({title:"很遗憾，没有中奖哦",icon:"none"})},2e3),setTimeout(function(){I(q),o&&o()},3500)):setTimeout(function(){if(v(e.data),1==e.data.rewardType)H("payHidden");else if(2==e.data.rewardType){var t,c;V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_saleSku",{activityid:a.superActId,product_id:null===e||void 0===e||null===(t=e.data)||void 0===t||null===(t=t.promotionSkuReward)||void 0===t?void 0:t.productId,skuid:null===e||void 0===e||null===(c=e.data)||void 0===c||null===(c=c.promotionSkuReward)||void 0===c?void 0:c.promotionSkuId}),G(!1),D(!0),setTimeout(function(){G(!0)},1e3)}else 3==e.data.rewardType&&(Y(e.data.securityCode),te(!0));setTimeout(function(){I(q),o&&o()},500)},2500)):Object(u.draCustomErrorReport)({opId:13,pageId:s,floorId:a.floorId,type:1,code:e.code,subCode:e.subCode,activityId:g,message:e.message}),setTimeout(function(){pe.current=!1},2500)}).catch(function(e){Object(u.draCustomErrorReport)({opId:13,pageId:s,floorId:a.floorId,type:2,activityId:g,message:"catch到".concat(e.message)}),I(2220),setTimeout(function(){b.a.showToast({title:"很遗憾，没有中奖哦",icon:"none"}),setTimeout(function(){I(q),pe.current=!1},500)},2e3)})},children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_text",src:"https://img13.360buyimg.com/imagetools/jfs/t1/112352/5/34133/6840/63b54291Fad3e2b70/17c03f276ee01d9b.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_time",children:["剩余",t.remainTimes,"次"]}),!de&&Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_hand",src:"https://img12.360buyimg.com/imagetools/jfs/t1/8602/7/20654/7137/63abddc9F9e67e402/ea554e45e74cac0a.png",mode:"aspectFit"})]}),2!=t.orderStatus&&t.remainTimes>0&&se&&Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",onClick:_e,children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_lock",src:"https://img11.360buyimg.com/imagetools/jfs/t1/146448/25/33834/2740/63b4ea8dF860ea40f/2a30cfd62c2d2397.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop",children:[Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop_left",children:["恭喜你抽中",Object(h.jsxs)(l.Text,{style:"color: #FF0026",children:[t.rewardMultiple||(null===y||void 0===y?void 0:y.pointReward.point),"倍"]}),"红包",Object(h.jsx)(l.View,{children:"支付后获得翻倍红包"})]}),Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_pop_right",onClick:_e,children:"去支付"})]})]}),2==t.orderStatus&&Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn",children:[Object(h.jsx)(l.Image,{className:"jdc-tab_content_btn_lock",src:"https://img11.360buyimg.com/imagetools/jfs/t1/146448/25/33834/2740/63b4ea8dF860ea40f/2a30cfd62c2d2397.png",mode:"aspectFit"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop",children:[Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_pop_left",children:"支付成功 翻倍红包正在发放中"}),Object(h.jsxs)(l.View,{className:"jdc-tab_content_btn_pop_right",onClick:function(){be||(ue(!0),o&&o(),b.a.nextTick(function(){setTimeout(function(){ue(!1)},200)}))},children:[be?Object(h.jsx)(l.View,{className:"jdc-product-loading"}):"","刷新",be?Object(h.jsx)("text",{children:"中"}):null]})]})]}),2!=t.orderStatus&&t.remainTimes<=0&&t.maxPop&&Object(h.jsx)(l.View,{className:"jdc-tab_content_btn disabled",children:Object(h.jsx)(l.View,{className:"jdc-tab_content_btn_notime",children:"抽奖次数已用完"})}),2!=t.orderStatus&&t.remainTimes<=0&&!t.maxPop&&Object(h.jsx)(l.View,{className:"jdc-tab_content_btn",onClick:function(e){e.stopPropagation(),j?(b.a.showToast({title:"当前没有抽奖机会，去下单获得",icon:"none",duration:1200}),setTimeout(function(){W.event.emit("market:component:scrollToTurnSku".concat(s))},500)):x({loginColor:{biz:"signcomponent"}}).then(function(){b.a.showToast({icon:"none",title:"哎呀来晚了，今天的奖品抢完了~"}),o&&o()})},children:Object(h.jsx)(l.Image,{style:{paddingTop:"92rpx"},className:"jdc-tab_content_btn_text",src:"https://img13.360buyimg.com/imagetools/jfs/t1/112352/5/34133/6840/63b54291Fad3e2b70/17c03f276ee01d9b.png",mode:"aspectFit"})}),Object(h.jsxs)(l.View,{className:"jdc-tab_main_btn",onClick:function(){j?(V.click("W_jdgwxcx_glbmarket_superwheel_Click_toOrder",{type:2,activityid:a.superActId}),W.event.emit("market:component:scrollToTurnSku".concat(s))):x({loginColor:{biz:"signcomponent"}}).then(function(){o&&o()})},children:[Object(h.jsx)(l.View,{className:"jdc-tab_main_btn_tip",children:a.mainBtnTips||"每下1单抽1次"}),Object(h.jsx)(l.Image,{className:"jdc-tab_main_btn_shadow",src:"https://img13.360buyimg.com/imagetools/jfs/t1/37657/17/20984/3340/63b52641Fa686dd66/96183163bf88dd60.png",mode:"aspectFit"}),Object(h.jsx)(l.Text,{children:a.mainBtnTxt||"下单获得抽奖机会"})]}),Object(h.jsx)(l.View,{className:"jdc-tab_main_btn_desc",children:a.mainBtnDesc||"仅限购买指定商品，每月最多获得10次抽奖机会"}),B&&y&&Object(h.jsx)(E,{closeDialog:function(e){H(""),oe(e),o&&o()},glbConfig:a,showKey:B,query:c,pageId:s,rewardData:y,activityId:a.superActId,tabData:t}),P&&Object(h.jsx)(F,{skuShow:X,tabData:t,rewardData:y,closeBoxShow:function(){D(!1),G(!1)},activityId:a.superActId}),ee&&Object(h.jsx)(l.View,{className:"super-tabdialog",children:Object(h.jsxs)(l.View,{className:"coupon_reward-wrap",children:[Object(h.jsx)(l.View,{className:"coupon_reward_close","data-name":"couponRewardShow",onClick:function(){te(!1)}}),Object(h.jsx)("couponDialog",{list:Object(d.a)(Object(d.a)({},a),{},{activeId:a.superActId}),query:c||{},pageId:s,couponRewardShow:ee,couponRewardData:y.couponReward,StreamConstants:T}),J&&Object(h.jsxs)(l.View,{className:"jdc-tabdialog__code coupon_reward_code",children:["防伪码:",J]})]})})]})},X=(a("As1j"),b.a.getApp()),G=a("faye"),z=a.n(G),$={component:!0,usingComponents:{couponDialog:"../../../../../../../pages/marketing/glb/components/jdc-hotpacket/compontent/couponDialog/index",redPacketSkuDialog:"../../../../../../../pages/marketing/glb/components/jdc-hotpacket/compontent/redPacketSkuDialog/index"}};Component(Object(o.createNativeComponentConfig)(function(e){var t=e.query,a=e.pageId,c=e.glbConfig,s=Object(m.useState)(),o=Object(r.a)(s,2),j=o[0],p=o[1],x=Object(m.useState)(),w=Object(r.a)(x,2),O=w[0],f=w[1],I=Object(m.useState)(0),k=Object(r.a)(I,2),N=k[0],y=k[1],v=Object(m.useState)(!1),C=Object(r.a)(v,2),T=C[0],S=C[1],E=!1;c=Object(d.a)(Object(d.a)({},c),{},{freeCheckHeadBg:c.freeCheckHeadBg||"https://img13.360buyimg.com/imagetools/jfs/t1/197090/16/30627/6710/63ae5e65Fb472a220/402226522b609ee7.png",freeNoCheckHeadBg:c.freeNoCheckHeadBg||"https://img12.360buyimg.com/imagetools/jfs/t1/215050/3/24611/11105/63ae5e36F562290c7/dc2774933650bd76.png",superCheckHeadBg:c.superCheckHeadBg||"https://img11.360buyimg.com/imagetools/jfs/t1/140494/38/31939/7234/63ae5e40F227af599/4d34cb4fedd83001.png",superNoCheckHeadBg:c.superNoCheckHeadBg||"https://img12.360buyimg.com/imagetools/jfs/t1/9158/39/21287/12168/63ae5e59F2db6af4e/1203abe441b97e35.png"});var F=function(e,t){console.log("发送turnIsEmptyCallBack",e,t),X.event.emit("market:component:turnIsEmptyCallBack".concat(a),e,t)},B=function(){var t=Object(n.a)(Object(i.a)().mark(function t(){var s,o,n,r,l;return Object(i.a)().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return Object(u.draCustomInitReport)({opId:12}),s={floorId:c.floorId,name:c.name,status:0,message:""},t.prev=2,t.next=5,_.a.queryTurntableInfo({projectId:c.freeActId,superProjectId:c.superActId,openType:1,version:"V1.0"});case 5:0==(o=t.sent).code&&[0,102].indexOf(o.subCode)>=0&&o.data?((n=o.data||[]).forEach(function(e){1==e.type?r=e:c.superFlag&&(l=e)}),r&&V.exposure("W_jdgwxcx_glbmarket_superwheel_Expo_floor",{card_type:l?2:1,touchstone_expids:r.burriedExpLabel}),f(l),p(r),F(!l),r?e.$scope&&e.$scope.triggerEvent("pageevent",s):e.$scope&&e.$scope.triggerEvent("pageevent",Object(d.a)(Object(d.a)({},s),{},{status:1,message:"普通转盘数据未正常返回"}))):[108,110,111].indexOf(o.subCode)>=0?(S(!0),F(!1,!0),e.$scope&&e.$scope.triggerEvent("pageevent",Object(d.a)(Object(d.a)({},s),{},{status:1,message:"风控".concat(null===o||void 0===o?void 0:o.subCode)}))):(F(!0),Object(u.draCustomErrorReport)({opId:12,pageId:a,floorId:c.floorId,type:1,code:o.code,subCode:o.subCode,message:o.message}),e.$scope&&e.$scope.triggerEvent("pageevent",Object(d.a)(Object(d.a)({},s),{},{status:1,message:"接口异常code".concat(null===o||void 0===o?void 0:o.subCode)}))),t.next=14;break;case 9:t.prev=9,t.t0=t.catch(2),F(!0),Object(u.draCustomErrorReport)({opId:12,pageId:a,floorId:c.floorId,type:2,message:"catch到".concat(null===t.t0||void 0===t.t0?void 0:t.t0.message)}),e.$scope&&e.$scope.triggerEvent("pageevent",Object(d.a)(Object(d.a)({},s),{},{status:1,message:"catch异常code".concat(null===t.t0||void 0===t.t0?void 0:t.t0.message)}));case 14:case"end":return t.stop()}},t,null,[[2,9]])}));return function(){return t.apply(this,arguments)}}();Object(m.useEffect)(function(){E||(E=!0,B()),V.setCommonParam({pageId:a,channel:t.channel,floorId:c.floorId}),b.a.nextTick(function(){X.event.off("market:index:onShow"),X.event.off("market:index:onHide"),X.event.on("market:index:onShow",function(){E||(B(),E=!0)}),X.event.on("market:index:onHide",function(){E=!1})})},[]);var H=function(e){y(e)};return!j&&!T||T&&!c.showDefaultImg?null:Object(h.jsxs)(l.View,{className:"turn-table-wrap",children:[T&&!O&&c.showDefaultImg&&Object(h.jsxs)(l.View,{className:"turn-table-risk",children:[Object(h.jsx)(l.Image,{className:"turn-table-risk-img",src:"https://img11.360buyimg.com/img/jfs/t1/47366/32/22722/36729/6401c409F942b4fc4/cf7213419bea17bc.png"}),Object(h.jsx)(l.View,{children:"活动太火爆了~"})]}),!T&&Object(h.jsxs)(l.View,{className:"turn-table-noRisk",children:[Object(h.jsx)(l.Image,{className:"turn-table-bg",src:c.mainBg||"https://img11.360buyimg.com/imagetools/jfs/t1/116743/2/34108/228459/63bcfd12F6dfe48a7/6843dcd03e92dcc7.png"}),Object(h.jsxs)(l.View,{className:"turn-table-btn-wrap",children:[c&&c.ruleUrl&&Object(h.jsx)(l.View,{className:"rule-btn","data-ptag":"14","data-name":"changeRuleHidden",onClick:function(){V.click("W_jdgwxcx_glbmarket_superwheel_Click_rule",{url:c.ruleUrl}),g(c.ruleUrl)},children:"规则"}),Object(h.jsx)(l.View,{className:"rule-btn detail-btn","data-ptag":"15","data-name":"changeOrderHidden",onClick:function(e){V.click("W_jdgwxcx_glbmarket_superwheel_Click_histhistory"),X.event.emit("changeOrderHidden")},children:"明细"})]}),Object(h.jsxs)(l.View,{className:"turn-table-cont",style:{background:"linear-gradient(180deg, ".concat(c.tabBgColorStart||"#FFEDCA",", ").concat(c.tabBgColorEnd||"#fff"," 100%)")},children:[O?Object(h.jsxs)(l.View,{className:"turn-table-head",children:[Object(h.jsx)(l.View,{className:"turn-table-head-item turn-table-head-item1 ".concat(0==N?"current":""),style:{backgroundImage:"url(".concat(0==N?c.freeCheckHeadBg:c.freeNoCheckHeadBg)},onClick:H.bind(this,0)}),Object(h.jsx)(l.View,{className:"turn-table-head-item turn-table-head-item2 ".concat(1==N?"current":""),style:{backgroundImage:"url(".concat(1==N?c.superCheckHeadBg:c.superNoCheckHeadBg,")")},onClick:H.bind(this,1)})]}):Object(h.jsx)(l.View,{className:"turn-table-head-max",style:{backgroundImage:"url(".concat(c.freeHeadBg||"https://img10.360buyimg.com/imagetools/jfs/t1/32162/17/20252/7606/63abddc0F62907309/3120300300ea7a2e.png",")")}}),0==N&&Object(h.jsx)(D,{tabData:j,superTabData:O,glbConfig:c,query:t,pageId:a,reloadPage:B,gotoSuperTab:function(){y(1)}}),1==N&&O&&Object(h.jsx)(M,{tabData:O,glbConfig:c,pageId:a,query:t,reloadPage:B})]})]})]})},m,z.a,$))},"A/y9":function(e,t){e.exports=require("../../../../../../../common/cookie-v2/cookie")},As1j:function(e,t,a){},F5FC:function(e,t){e.exports=require("@plato/tarojs/react-jsx-runtime")},JKY5:function(e,t){e.exports=require("@plato/tarojs/runtime")},NGlB:function(e,t){e.exports=require("../../../../../../../common/request/request")},NSwa:function(e,t){e.exports=require("../../../../../../../models/pay/wechat_pay.js")},PoUE:function(e,t,a){},T3cT:function(e,t,a){},VWz9:function(e,t){e.exports=require("../../../../../../../api/JDReport/JDReport")},Vlrr:function(e,t){e.exports=require("@plato/tarojs/taro")},cDcd:function(e,t){e.exports=require("@plato/tarojs/react")},cNWv:function(e,t,a){},fRHZ:function(e,t){e.exports=require("../../../../../../../common/login/login.js")},faye:function(e,t){e.exports=require("@plato/tarojs/react-dom")},iQMM:function(e,t){e.exports=require("../../../../../../../common/localStorage.js")},nFWt:function(e,t){e.exports=require("../../../../../../../common/navigator.js")},"pM/v":function(e,t){e.exports=require("@plato/tarojs/platform-runtime")},tLZh:function(e,t,a){},tQK6:function(e,t,a){},z88W:function(e,t){e.exports=require("../../../../../../../common/fe_report/drasdk")}},[["6MEK","runtime","taro","common"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.js'});require("pages/marketing/glb-components/components/jdc-super-turn-table/components/inner/index.js");$gwx72_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_11 || [];
function gz$gwx72_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageId']])
Z([3,'onComponentEvent'])
Z([[9],[[9],[[8],'glbConfig',[[7],[3,'glbConfig']]],[[8],'query',[[7],[3,'query']]]],[[8],'pageId',[[7],[3,'pageId']]]])
Z([[7],[3,'glbConfig']])
Z(z[0])
Z([[7],[3,'query']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_11=true;
var x=['./pages/marketing/glb-components/components/jdc-super-turn-table/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_11_1()
var eZC=_v()
_(r,eZC)
if(_oz(z,0,e,s,gg)){eZC.wxVkey=1
var b1C=_mz(z,'inner',['bindpageevent',1,'props',1],[],e,s,gg)
_(eZC,b1C)
}
var o2C=_mz(z,'ruleDialog',['list',3,'pageId',1,'query',2],[],e,s,gg)
_(r,o2C)
eZC.wxXCkey=1
eZC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-super-turn-table/index.wxml'] = [$gwx72_XC_11, './pages/marketing/glb-components/components/jdc-super-turn-table/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-super-turn-table/index.wxml'] = $gwx72_XC_11( './pages/marketing/glb-components/components/jdc-super-turn-table/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-super-turn-table/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-super-turn-table/index.js";define("pages/marketing/glb-components/components/jdc-super-turn-table/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("./zwReport"));getApp();new e.Component({properties:{glbConfig:{type:Object,value:{}},query:{type:Object,value:{}},pageId:{type:String,value:""}},data:{},ready:function(){t.default.setCommonParam({pageId:this.data.pageId,channel:this.data.query.channel,floorId:this.data.glbConfig.floorId})},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-super-turn-table/index.js'});require("pages/marketing/glb-components/components/jdc-super-turn-table/index.js");$gwx72_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_12 || [];
function gz$gwx72_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onComponentEvent'])
Z([3,'onCloseUserInfo'])
Z([3,'onEndFissionCycle'])
Z([[7],[3,'list']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_12=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_12_1()
var o4C=_mz(z,'skin-a',['bindcomponentevent',0,'bindonCloseUserInfo',1,'bindonEndFissionCycle',1,'list',2,'pageId',3,'query',4],[],e,s,gg)
_(r,o4C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.wxml'] = [$gwx72_XC_12, './pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.wxml'] = $gwx72_XC_12( './pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/jdc-superfission";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.js";define("pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../component.js").Component)({properties:{list:Object,query:Object,pageId:String},data:{hidden:!0},methods:{onEndFissionCycle:function(e){this.triggerEvent("onendfissioncycle",{group_id:e.detail.group_id})},onCloseUserInfo:function(){this.triggerEvent("oncloseuserinfo")}}},"container");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.js'});require("pages/marketing/glb-components/components/jdc-superfission/jdc-superfission.js");$gwx72_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_13 || [];
function gz$gwx72_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'prizeInfo']])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_13=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_13_1()
var c6C=_v()
_(r,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_v()
_(o0C,aBD)
if(_oz(z,2,c9C,o8C,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
return o0C
}
c6C.wxXCkey=2
_2z(z,0,h7C,e,s,gg,c6C,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.wxml'] = [$gwx72_XC_13, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.wxml'] = $gwx72_XC_13( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../bases/component.js"),n={properties:{prizeInfo:{type:Array,default:function(){return[]}},showTime:{type:Boolean,default:function(){return!1}}}};new e.JDComponent(n);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/coupons/index.js");$gwx72_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_14 || [];
function gz$gwx72_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doTask'])
Z([[7],[3,'createGroupInfo']])
Z([[7],[3,'viewagain']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_14=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_14_1()
var eDD=_mz(z,'view',['bindtap',0,'data-create-group-info',1,'data-viewagain',1],[],e,s,gg)
var bED=_n('slot')
_(eDD,bED)
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'] = [$gwx72_XC_14, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml'] = $gwx72_XC_14( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},a=require("../../../../../../../../common/navigator.js"),e=require("../../report"),i=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}(require("../../../common/stream-constants")),r=require("../../../common/zw-report"),o=require("../../../../../../../../common/utils");Component({properties:{createGroupInfo:Object,jumpToTaskTime:Number,hasDoDurationTask:Boolean,viewagain:Number,list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:String},data:{createGroupInfo:{},jumpToTaskTime:0,hasDoDurationTask:!1,viewagain:0},pageLifetimes:{show:function(){var t=this.data.createGroupInfo||{},a=t.duration,r=void 0===a?5:a,o=t.active_id,s=void 0===o?"":o;this.data.hasDoDurationTask&&this.data.createGroupInfo&&(new Date).getTime()-this.data.jumpToTaskTime>=1e3*r?(this.triggerEvent("showBrowserAgainModal",{switch:"3"}),this.triggerEvent("toCreateGroup",{active_id:s}),this.data.jumpToTaskTime=0):this.data.hasDoDurationTask&&((0,e.addPtagExposure)(66),this.reportExpo(i.TASK_FAIL_CURTAIN_EXPO,{user_type:"master"}),this.triggerEvent("showTaskSuccessModal",{switch:"3"}),this.triggerEvent("showBrowserAgainModal",{switch:"1"})),this.data.hasDoDurationTask=!1},hide:function(){}},lifetimes:{detached:function(){}},methods:{doTask:(0,o.throttle)(function(t){var r=t.currentTarget.dataset.viewagain?t.currentTarget.dataset.viewagain:0,o=t.currentTarget.dataset.createGroupInfo?t.currentTarget.dataset.createGroupInfo:{},s=o||{},d=s.is_task,n=void 0===d?0:d,c=s.active_id,u=void 0===c?"":c,p=s.duration,h=void 0===p?5:p,g=(o||{}).jumpUrl,l=void 0===g?"":g;0==n?2==r?((0,e.addPtag)(43),this.reportClick(i.MEMBER_TO_MASTER_CREATE,{click_pos:"curtain"})):((0,e.addPtag)(2),this.reportClick(i.CREATE_GROUP)):2==r?((0,e.addPtag)(43),this.reportClick(i.MEMBER_TO_MASTER_CREATE,{click_pos:"curtain"})):1==r?((0,e.addPtag)(67),this.reportClick(i.TASK_BROWSE_AGAIN,{user_type:"master"})):((0,e.addPtag)(65),this.reportClick(i.CREATE_GROUP));try{if(1===o.finishFlag)return;return this.triggerEvent("clickCreateGroup"),0==n?void this.triggerEvent("toCreateGroup",{active_id:u}):(l=l||"/pages/bean_park/index/index",(0,a.goto)(l,{counttime:h}),this.data.jumpToTaskTime=(new Date).getTime(),void(this.data.hasDoDurationTask=!0))}catch(t){console.log(t)}},2e3),reportClick:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments[1];(0,r.ZwReportClick)({pageId:i.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},e,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})},reportExpo:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments[1];(0,r.ZwReportExpo)({pageId:i.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},e,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/createGroup/index.js");$gwx72_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_15 || [];
function gz$gwx72_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'supfission_fail_cont'])
Z([[2,'!'],[[2,'!'],[[7],[3,'isMasterType']]]])
Z([[2,'!'],[[7],[3,'isMasterType']]])
Z([[7],[3,'guestCanCreateGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_15=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_15_1()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,2,e,s,gg)){fID.wxVkey=1
var cJD=_v()
_(fID,cJD)
if(_oz(z,3,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'] = [$gwx72_XC_15, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'] = $gwx72_XC_15( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../bases/component.js"),t={properties:{prizeConfig:Object,info:Object,isMasterType:String,toastModalCont:String,guestCanCreateGroup:Boolean},data:{},attached:function(){},detached:function(){},methods:{handleClose:function(){this.triggerEvent("close")},handleReOpen:function(){this.triggerEvent("createGroup"),this.triggerEvent("close")},handleStart:function(){this.triggerEvent("createGroup",{currentTarget:{dataset:{rd:14}}}),this.triggerEvent("close")}}};new e.JDComponent(t);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js");$gwx72_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_16 || [];
function gz$gwx72_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'activityInfo']],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'family_number']]])
Z([3,'super_fission-guide-member'])
Z([[7],[3,'map']])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'createTitle']])
Z(z[2])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'family_number']],[3,'guideTitle']])
Z(z[2])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'family_number']],[3,'guide_subtitle']])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'userInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'userInfo']],[3,'canCreateGroup']],[1,1]]])
Z([3,'goTo'])
Z([3,'super_fission-goto-fission-button btn_brethe'])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'family_number']],[3,'button_link']])
Z([a,[3,'background: '],[[2,'||'],[[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'primaryBtnBgColor']]],[1,'']],[3,';color: '],[[2,'||'],[[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'primaryBtnColor']]],[1,'']],[3,';']])
Z([3,'15'])
Z(z[2])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'family_number']],[3,'button_txt']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_16=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_16_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
var cMD=_n('view')
_rz(z,cMD,'class',1,e,s,gg)
var lOD=_mz(z,'textformat',['map',2,'text',1],[],e,s,gg)
_(cMD,lOD)
var aPD=_mz(z,'textformat',['map',4,'text',1],[],e,s,gg)
_(cMD,aPD)
var tQD=_mz(z,'textformat',['map',6,'text',1],[],e,s,gg)
_(cMD,tQD)
var oND=_v()
_(cMD,oND)
if(_oz(z,8,e,s,gg)){oND.wxVkey=1
var eRD=_mz(z,'button',['bindtap',9,'class',1,'data-path',2,'style',3],[],e,s,gg)
var bSD=_mz(z,'textformat',['addRdExpo',13,'map',1,'text',2],[],e,s,gg)
_(eRD,bSD)
_(oND,eRD)
}
oND.wxXCkey=1
oND.wxXCkey=3
_(oLD,cMD)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.wxml'] = [$gwx72_XC_16, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.wxml'] = $gwx72_XC_16( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../bases/component.js"),e=require("../../../../../../../../common/navigator.js"),o={properties:{info:Object,map:Object},methods:{goTo:function(t){t&&t.currentTarget.dataset.path&&(this.triggerEvent("goToFamily"),(0,e.goto)(t.currentTarget.dataset.path))}}};new t.JDComponent(o);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/guideMember/index.js");$gwx72_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_17 || [];
function gz$gwx72_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[6],[[7],[3,'member']],[3,'member']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'member']],[3,'member']])
Z([3,'index'])
Z([a,[3,'super_fission-member-item '],[[2,'||'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'isEmpty']]],[1,'super_fission-member-item-active']],[1,'']],[3,' '],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'member']],[3,'member']],[3,'length']],[1,5]],[[2,'<'],[[7],[3,'index']],[1,4]]],[1,'super_fission-member-item-compact']],[1,'']]])
Z([[2,'||'],[[2,'&&'],[[2,'<'],[[6],[[6],[[7],[3,'member']],[3,'member']],[3,'length']],[1,6]],[[2,'!='],[[7],[3,'index']],[1,0]]],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'member']],[3,'member']],[3,'length']],[1,5]],[[2,'=='],[[7],[3,'index']],[1,5]]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'member']],[3,'member']],[3,'length']],[1,5]],[[2,'=='],[[7],[3,'index']],[1,4]]])
Z([3,'super_fission-member-item-avatar'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isEmpty']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'masterTag']],[1,1]])
Z([[2,'<'],[[6],[[6],[[7],[3,'member']],[3,'member']],[3,'length']],[1,6]])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupStatus']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_17=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_17_1()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var oVD=_v()
_(xUD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_n('view')
_rz(z,o2D,'class',3,hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,4,hYD,cXD,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,5,hYD,cXD,gg)){a4D.wxVkey=1
}
var t5D=_n('view')
_rz(z,t5D,'class',6,hYD,cXD,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,7,hYD,cXD,gg)){e6D.wxVkey=1
var b7D=_v()
_(e6D,b7D)
if(_oz(z,8,hYD,cXD,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,9,hYD,cXD,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
}
else if(_oz(z,10,hYD,cXD,gg)){e6D.wxVkey=2
}
else{e6D.wxVkey=3
}
e6D.wxXCkey=1
_(o2D,t5D)
l3D.wxXCkey=1
a4D.wxXCkey=1
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,1,fWD,e,s,gg,oVD,'item','index','index')
}
xUD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.wxml'] = [$gwx72_XC_17, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.wxml'] = $gwx72_XC_17( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../bases/component.js"),r={properties:{info:Object,member:Object}};new e.JDComponent(r);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/members/index.js");$gwx72_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_18 || [];
function gz$gwx72_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_18=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.wxml'] = [$gwx72_XC_18, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.wxml'] = $gwx72_XC_18( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../bases/component.js"),e={properties:{dialogStyle:Object,guestPrizeConfig:Object,prizeConfig:Object,taskInfos:{type:Object,value:{},observer:function(t,e){t.duration!=e.duration&&(this.timer&&this.$clearTimeout(this.timer),this.setData({num:t.duration}),this.countDown(t.duration))}}},data:{num:0},attached:function(){},detached:function(){this.timer&&clearTimeout(this.timer)},methods:{countDown:function(t){var e=this;t>0?this.timer=setTimeout(function(){e.setData({num:t-1}),e.timer&&clearTimeout(e.timer),e.countDown(t-1)},1e3):(this.triggerEvent("doScanTask",this.data.taskInfos),this.triggerEvent("close"))}}};new t.JDComponent(e);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/scanTaskTip/index.js");$gwx72_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_19 || [];
function gz$gwx72_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'supfission_success_main'])
Z([3,'supfission_success_main_prize'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,1]],[[2,'=='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,2]]])
Z([[2,'=='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,3]])
Z([3,'supfission_success_main_desc'])
Z([[2,'=='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,2]],[[2,'=='],[[6],[[7],[3,'rewardInfoList']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,2]],[[2,'>'],[[6],[[7],[3,'rewardInfoList']],[3,'length']],[1,1]]])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_19=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_19_1()
var fAE=_n('view')
_rz(z,fAE,'class',0,e,s,gg)
var cBE=_n('view')
_rz(z,cBE,'class',1,e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,2,e,s,gg)){hCE.wxVkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,3,e,s,gg)){oDE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
_(fAE,cBE)
var cEE=_n('view')
_rz(z,cEE,'class',4,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,5,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,6,e,s,gg)){lGE.wxVkey=1
}
var aHE=_v()
_(cEE,aHE)
if(_oz(z,7,e,s,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(cEE,tIE)
if(_oz(z,8,e,s,gg)){tIE.wxVkey=1
}
oFE.wxXCkey=1
lGE.wxXCkey=1
aHE.wxXCkey=1
tIE.wxXCkey=1
_(fAE,cEE)
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.wxml'] = [$gwx72_XC_19, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.wxml'] = $gwx72_XC_19( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../bases/component.js"),e={properties:{isMaster:Boolean,prizeConfig:Object,rewardInfoList:Array},data:{num:5},attached:function(){this.countDown()},detached:function(){this.timer&&clearTimeout(this.timer)},methods:{countDown:function(){var t=this;this.data.num>0?this.timer=setTimeout(function(){t.setData({num:t.data.num-1}),t.timer&&clearTimeout(t.timer),t.countDown()},1e3):this.triggerEvent("close",{target:{dataset:{switch:0}}})},handleClose:function(){this.triggerEvent("close",{target:{dataset:{switch:0}}})}}};new t.JDComponent(e);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/successModal/index.js");$gwx72_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_20 || [];
function gz$gwx72_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doTask'])
Z([[7],[3,'taskInfo']])
Z([[7],[3,'viewagain']])
Z([[7],[3,'viewpage']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_20=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_20_1()
var bKE=_mz(z,'view',['bindtap',0,'data-taskInfo',1,'data-viewagain',1,'data-viewpage',2],[],e,s,gg)
var oLE=_n('slot')
_(bKE,oLE)
_(r,bKE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'] = [$gwx72_XC_20, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml'] = $gwx72_XC_20( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var i=arguments[a];for(var e in i)Object.prototype.hasOwnProperty.call(i,e)&&(t[e]=i[e])}return t},a=require("../../../../../../../../common/navigator.js"),i=require("../../report"),e=function(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(a[i]=t[i]);return a.default=t,a}(require("../../../common/stream-constants")),r=require("../../../common/zw-report"),o=require("../../../../../../../../common/utils");Component({properties:{taskInfo:Object,jumpToTaskTime:Number,hasDoDurationTask:Boolean,viewagain:Number,viewpage:Number,list:{type:Object,value:{}},query:{type:Object,value:{}},pageId:{type:String,value:""}},data:{taskInfo:{},jumpToTaskTime:0,hasDoDurationTask:!1,viewagain:0,viewpage:1},pageLifetimes:{show:function(){var t=this.data.taskInfo||{},a=t.duration,r=void 0===a?5:a,o=t.active_id,s=void 0===o?"":o,n=t.group_id,d=void 0===n?"":n;this.data.hasDoDurationTask&&this.data.taskInfo&&(new Date).getTime()-this.data.jumpToTaskTime>=1e3*r?(this.triggerEvent("showDoTaskModal",{switch:"3"}),this.triggerEvent("showAgainTaskModal",{switch:"3"}),this.triggerEvent("joinGroup",{group_id:d,active_id:s}),this.data.jumpToTaskTime=0):this.data.hasDoDurationTask&&(this.triggerEvent("showDoTaskModal",{switch:"3"}),this.triggerEvent("showAgainTaskModal",{switch:"1"}),(0,i.addPtagExposure)(37),this.reportExpo(e.TASK_FAIL_CURTAIN_EXPO,{user_type:"member"})),this.data.hasDoDurationTask=!1},hide:function(){}},lifetimes:{detached:function(){}},methods:{doTask:(0,o.throttle)(function(t){var r=t&&t.currentTarget&&t.currentTarget.dataset.viewagain?t.currentTarget.dataset.viewagain:0,o=t&&t.currentTarget&&t.currentTarget.dataset.viewpage?t.currentTarget.dataset.viewpage:0,s=t&&t.currentTarget&&t.currentTarget.dataset.taskinfo?t.currentTarget.dataset.taskinfo:{},n=(s||{}).jumpUrl,d=void 0===n?"":n,g=s||{},u=g.is_task,c=void 0===u?0:u,p=g.duration,h=void 0===p?5:p,v=g.active_id,l=void 0===v?"":v,T=g.group_id,m=void 0===T?"":T;r?((0,i.addPtag)(38),this.reportClick(e.TASK_BROWSE_AGAIN,{user_type:"member"})):o?((0,i.addPtag)(53,{link:d}),this.reportClick(e.JION_GROUP,{click_pos:"home"})):((0,i.addPtag)(35,{link:d}),this.reportClick(e.JION_GROUP,{click_pos:"curtain"}));try{if(1===s.finishFlag)return;return this.triggerEvent("clickJoinGroup"),0==c?(this.triggerEvent("showDoTaskModal",{switch:"3"}),void this.triggerEvent("joinGroup",{group_id:m,active_id:l})):(d=d||"/pages/bean_park/index/index",(0,a.goto)(d,{counttime:h}),this.data.jumpToTaskTime=(new Date).getTime(),void(this.data.hasDoDurationTask=!0))}catch(t){console.log(t)}},2e3),reportClick:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments[1];(0,r.ZwReportClick)({pageId:e.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},i,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})},reportExpo:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments[1];(0,r.ZwReportExpo)({pageId:e.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:a,eparam:t({},i,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/task/index.js");$gwx72_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_21 || [];
function gz$gwx72_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_21=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.wxml'] = [$gwx72_XC_21, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.wxml'] = $gwx72_XC_21( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../report"),e=require("../../../../../../../../common/wqvue/indexv1.2"),r={properties:{map:Object,text:String,addRd:String,addRdExpo:String},computed:{textArray:function(){for(var t=[],e="",r=0;r<this.text.length;r++)"{"==this.text[r]?(e&&t.push({content:e}),e=""):e&&"}"==this.text[r]?(t.push({content:this.attrMap(e),tag:"text"}),e=""):e+=this.text[r];return e&&t.push({content:e}),t}},methods:{attrMap:function(t){if(t)return t=t.replace(/-/g,"_"),this.map[t]||t}},attached:function(){this.addRd&&(0,t.addPtag)(this.addPtag),this.addRdExpo&&(0,t.addPtagExposure)(this.addRdExpo)}};new e.WqComponent(r,"textformat");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/textFormat/index.js");$gwx72_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_22 || [];
function gz$gwx72_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_22=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_22_1()
var fOE=_v()
_(r,fOE)
if(_oz(z,0,e,s,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.wxml'] = [$gwx72_XC_22, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.wxml'] = $gwx72_XC_22( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../bases/component.js"),e=require("../../api"),a={properties:{activeid:String},data:{list:[]},methods:{getWinList:function(){var t=this,a={activeId:this.data.activeid};(0,e.getRewardCarousel)(a).then(function(e){if(0===e.code&&0===e.subCode&&e.data&&e.data.length>0){var a=[];e.data.map(function(t){t.nickName&&t.prizeName&&a.push({text:t.nickName+"领了"+t.prizeName})}),t.setData({list:a})}}).catch(function(t){console.log("getRewardCarousel Error: ",t)})}},ready:function(){this.getWinList()}};new t.JDComponent(a);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/winList/index.js");$gwx72_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_23 || [];
function gz$gwx72_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[6],[[7],[3,'info']],[3,'activityInfo']])
Z([a,[3,'super_fission-floor '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[1,'super_fission-floor_ddfstyle'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'list']],[3,'hiddenFloor']],[1,'super_fission-floor_hidden'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'3']],[1,'shortFloor_style'],[1,'']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'list']],[3,'hiddenFloor']]],[[2,'!='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'3']]])
Z([[2,'!='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']])
Z(z[5])
Z([[7],[3,'ruleInfo']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'list']],[[6],[[7],[3,'list']],[3,'active_id']]],[[2,'!='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']]])
Z([[6],[[7],[3,'list']],[3,'active_id']])
Z([[2,'=='],[[7],[3,'showBlock']],[1,1]])
Z([a,[3,'super_fission-block-one '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[1,'super_fission-block-one_ddfstyle'],[1,'']]])
Z([[7],[3,'restrictLabelCreate']])
Z([[7],[3,'restrictSameArea']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[[2,'=='],[[6],[[7],[3,'list']],[3,'showPrize']],[1,'no']]])
Z([[7],[3,'info']])
Z([[7],[3,'member']])
Z([3,'super_fission_main'])
Z([[2,'!='],[[6],[[7],[3,'prizeConfig']],[3,'prizeType']],[1,5]])
Z([[7],[3,'textFormatMap']])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'createTitle']])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'userInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'userInfo']],[3,'canCreateGroup']],[1,1]]])
Z([3,'super_fission_create'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'lbsSwitch']],[[2,'!='],[[6],[[7],[3,'lbsInfo']],[3,'locationGetting']],[1,'success']]])
Z(z[19])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'createButtonTxt']])
Z([3,'clickCreateGroup'])
Z([3,'showBrowserAgainModal'])
Z([3,'toShowTaskSuccessModal'])
Z([3,'toCreateGroup'])
Z([[7],[3,'createGroupInfo']])
Z([[7],[3,'list']])
Z([[7],[3,'pageId']])
Z([[7],[3,'query']])
Z([1,0])
Z(z[19])
Z(z[25])
Z([[2,'=='],[[7],[3,'showBlock']],[1,2]])
Z([[2,'=='],[[7],[3,'showBlock']],[1,3]])
Z([a,[3,'super_fission-block-three '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[1,'super_fission-block-three_ddfstyle'],[1,'']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[[2,'!='],[[6],[[7],[3,'list']],[3,'showPrize']],[1,'no']]])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z([a,[3,'super_fission_bottomhalf '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[1,'super_fission_bottomhalf_ddfstyle'],[1,'']]])
Z(z[15])
Z(z[16])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupType']],[1,1]])
Z([[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupStatus']],[1,1]])
Z(z[19])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'guideButtonTxt']])
Z([3,'super_fission_create super_fission_create_lesspadding'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'info']],[3,'userInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'userInfo']],[3,'canCreateGroup']],[1,1]]],[[2,'!'],[[2,'&&'],[[6],[[6],[[7],[3,'info']],[3,'userInfo']],[3,'existMasterGroupIng']],[[2,'!=='],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'activeType']],[1,3]]]]],[[2,'!'],[[7],[3,'restrictMasterCreateAgain']]]])
Z([3,'wantToCreateGroup'])
Z([3,'super_fission_create_longbtn'])
Z([3,'9'])
Z(z[19])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'againButtonTxt']])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'groupInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupStatus']],[1,1]]])
Z(z[52])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'restrictGusterToMasterFlag']]],[[6],[[7],[3,'info']],[3,'userInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'userInfo']],[3,'canCreateGroup']],[1,1]]])
Z(z[54])
Z([3,'super_fission_create_short_btnr super_fission_create_short_btnr_moremargin'])
Z([3,'14'])
Z(z[19])
Z([[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'masterButtonTxt']])
Z(z[52])
Z(z[61])
Z(z[54])
Z(z[55])
Z(z[64])
Z(z[19])
Z(z[66])
Z([[2,'=='],[[7],[3,'showBlock']],[1,4]])
Z([a,[3,'super_fission-block-four '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[1,'super_fission-block-four_ddfstyle'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'groupInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupStatus']],[1,3]]])
Z([[2,'=='],[[6],[[7],[3,'getPrizeInfo']],[3,'prizeType']],[1,3]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'getPrizeInfo']],[3,'prizeType']],[1,1]],[[2,'=='],[[6],[[7],[3,'getPrizeInfo']],[3,'prizeType']],[1,4]]])
Z([[2,'=='],[[6],[[7],[3,'getPrizeInfo']],[3,'prizeType']],[1,5]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'prizeInfoList']],[3,'length']],[1,1]])
Z([[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'prizeInfoList']])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'groupInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupType']],[1,1]]])
Z(z[22])
Z(z[76])
Z(z[53])
Z(z[54])
Z([3,'super_fission_create_short_btnl'])
Z(z[56])
Z(z[19])
Z(z[58])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[19])
Z(z[58])
Z(z[22])
Z(z[76])
Z(z[61])
Z(z[54])
Z([3,'super_fission_create_short_btnr'])
Z(z[64])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'info']],[3,'groupInfo']],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'groupInfo']],[3,'groupType']],[1,2]]],[[6],[[7],[3,'query']],[3,'group_id']]])
Z(z[19])
Z(z[66])
Z(z[61])
Z(z[54])
Z(z[55])
Z(z[64])
Z(z[103])
Z(z[19])
Z(z[66])
Z([[2,'=='],[[7],[3,'showBlock']],[1,6]])
Z([a,[3,'super_fission-block-six '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'2']],[1,'super_fission-block-six_ddfstyle'],[1,'']]])
Z([[7],[3,'restrictLabelJoin']])
Z(z[13])
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'activityInfo']],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']]])
Z(z[40])
Z(z[22])
Z(z[23])
Z(z[19])
Z([[2,'||'],[[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'joinButtonTxt']],[1,'立即参团领福利']])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'isHelpTask']],[1,1]])
Z([3,'catchEndDoTask'])
Z([3,'clickJoinGroup'])
Z([3,'joinGroup'])
Z([3,'showAgainTaskModal'])
Z([3,'showDoTaskModal'])
Z([3,'showTaskSuccessModal'])
Z([3,'showToast'])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[7],[3,'taskInfo']])
Z(z[34])
Z([1,1])
Z(z[19])
Z(z[122])
Z([[2,'=='],[[7],[3,'showBlock']],[1,7]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'list']],[3,'hiddenFloor']]],[[2,'=='],[[6],[[7],[3,'list']],[3,'styleType']],[1,'3']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'shortGuestGiveFail',[[7],[3,'shortGuestGiveFail']]],[[8],'shortGuestPrizeFail',[[7],[3,'shortGuestPrizeFail']]]],[[8],'joinResult',[[7],[3,'joinResult']]]],[[8],'shortMasterBtnShow',[[7],[3,'shortMasterBtnShow']]]],[[8],'shortGuestBtnShow',[[7],[3,'shortGuestBtnShow']]]],[[8],'shortGuestText',[[7],[3,'shortGuestText']]]],[[8],'restrictLabelJoin',[[7],[3,'restrictLabelJoin']]]],[[8],'shortFloorType',[[7],[3,'shortFloorType']]]],[[8],'goTo',[[7],[3,'goTo']]]],[[8],'info',[[7],[3,'info']]]],[[8],'shortFloorMasterError',[[7],[3,'shortFloorMasterError']]]],[[8],'shortFloorGuestError',[[7],[3,'shortFloorGuestError']]]],[[8],'member',[[7],[3,'member']]]],[[8],'validTimeLeft',[[7],[3,'validTimeLeft']]]],[[8],'restrictLabelCreate',[[7],[3,'restrictLabelCreate']]]],[[8],'restrictSameArea',[[7],[3,'restrictSameArea']]]],[[8],'prizeConfig',[[7],[3,'prizeConfig']]]],[[8],'showBlock',[[7],[3,'showBlock']]]],[[8],'list',[[7],[3,'list']]]],[[8],'query',[[7],[3,'query']]]],[[8],'pageId',[[7],[3,'pageId']]]],[[8],'createGroupInfo',[[7],[3,'createGroupInfo']]]],[[8],'showBrowserAgainModal',[[7],[3,'showBrowserAgainModal']]]],[[8],'toCreateGroup',[[7],[3,'toCreateGroup']]]],[[8],'toShowTaskSuccessModal',[[7],[3,'toShowTaskSuccessModal']]]],[[8],'clickCreateGroup',[[7],[3,'clickCreateGroup']]]],[[8],'shortFloorPrizeConfig',[[7],[3,'shortFloorPrizeConfig']]]])
Z([3,'newFloorTemplate'])
Z([[7],[3,'ruleShow']])
Z([[7],[3,'showWarnning']])
Z([[7],[3,'showDoTask']])
Z([3,'super_fission-rule'])
Z([3,'2'])
Z([[2,'==='],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'activeType']],[1,3]])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[134])
Z(z[34])
Z(z[34])
Z(z[19])
Z(z[122])
Z(z[22])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[134])
Z(z[34])
Z(z[34])
Z(z[19])
Z(z[122])
Z([[7],[3,'showAgainTask']])
Z(z[124])
Z(z[126])
Z(z[127])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[134])
Z(z[136])
Z([[7],[3,'showTaskSuccess']])
Z(z[146])
Z(z[147])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'activeType']],[1,5]],[[6],[[6],[[6],[[7],[3,'info']],[3,'activityInfo']],[3,'showContent']],[3,'isGuestAutoAssist']]])
Z(z[129])
Z([3,'0'])
Z([3,'1'])
Z([3,'false'])
Z([[7],[3,'shortFloorPrizeConfig']])
Z([[6],[[7],[3,'info']],[3,'memberRewardInfoList']])
Z([3,'super_fission_dialog_success'])
Z([[6],[[7],[3,'dialogStyle']],[3,'guestJoinSuccessBgStyle']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'restrictGusterToMasterFlag']]],[[2,'!'],[[7],[3,'restrictLabelCreate']]]],[[6],[[7],[3,'info']],[3,'userInfo']]],[[2,'=='],[[6],[[6],[[7],[3,'info']],[3,'userInfo']],[3,'canCreateGroup']],[1,1]]])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([1,2])
Z(z[19])
Z(z[66])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'joinResult']],[3,'data']],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'prizeInfoList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'prizeInfoList']],[3,'length']],[1,0]]],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'joinResult']],[3,'data']],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'commodityInfoList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'commodityInfoList']],[3,'length']],[1,0]]]])
Z([3,'super_fission_gift_cont'])
Z([[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'prizeInfoList']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'joinResult']],[3,'data']],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'prizeInfoList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'prizeInfoList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'joinResult']],[3,'data']],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'commodityInfoList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'joinResult']],[3,'data']],[3,'commodityInfoList']],[3,'length']],[1,0]]])
Z([[7],[3,'showCreateAgainModal']])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[136])
Z([[7],[3,'showPrizeListModal']])
Z([[6],[[7],[3,'info']],[3,'masterRewardInfoList']])
Z([[6],[[7],[3,'ddfErrorDialog']],[3,'show']])
Z([[7],[3,'showGuestScanTask']])
Z([3,'closeScanTaskTip'])
Z(z[126])
Z(z[201])
Z(z[134])
Z([[7],[3,'masterSuccessShow']])
Z([3,'handleCloseMasterSuccess'])
Z(z[198])
Z(z[199])
Z([3,'true'])
Z(z[201])
Z(z[233])
Z([[7],[3,'showToastModal']])
Z([3,'handleTMClose'])
Z([3,'beforeCreateGroup'])
Z(z[61])
Z(z[15])
Z([[7],[3,'isMasterType']])
Z(z[201])
Z([[7],[3,'toastModalCont']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_23=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.wxml','/common/toast/toast.wxml','./template/newFloorTemplate/newFloorTemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_23_1()
var hQE=e_[x[0]].i
_ai(hQE,x[1],e_,x[0],1,1)
var cSE=_v()
_(r,cSE)
var oTE=_oz(z,1,e,s,gg)
var lUE=_gd(x[0],oTE,e_,d_)
if(lUE){
var aVE=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cSE.wxXCkey=3
lUE(aVE,aVE,cSE,gg)
gg.f=cur_globalf
}
else _w(oTE,x[0],2,14)
_ai(hQE,x[2],e_,x[0],3,2)
var oRE=_v()
_(r,oRE)
if(_oz(z,2,e,s,gg)){oRE.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',3,e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,4,e,s,gg)){eXE.wxVkey=1
var tAF=_v()
_(eXE,tAF)
if(_oz(z,5,e,s,gg)){tAF.wxVkey=1
}
var eBF=_v()
_(eXE,eBF)
if(_oz(z,6,e,s,gg)){eBF.wxVkey=1
var xEF=_v()
_(eBF,xEF)
if(_oz(z,7,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
}
var bCF=_v()
_(eXE,bCF)
if(_oz(z,8,e,s,gg)){bCF.wxVkey=1
var oFF=_n('win-list')
_rz(z,oFF,'activeid',9,e,s,gg)
_(bCF,oFF)
}
var oDF=_v()
_(eXE,oDF)
if(_oz(z,10,e,s,gg)){oDF.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',11,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,12,e,s,gg)){cHF.wxVkey=1
}
else if(_oz(z,13,e,s,gg)){cHF.wxVkey=2
}
else{cHF.wxVkey=3
var hIF=_v()
_(cHF,hIF)
if(_oz(z,14,e,s,gg)){hIF.wxVkey=1
var cKF=_mz(z,'members',['info',15,'member',1],[],e,s,gg)
_(hIF,cKF)
}
else{hIF.wxVkey=2
var oLF=_n('view')
_rz(z,oLF,'class',17,e,s,gg)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,18,e,s,gg)){lMF.wxVkey=1
}
else{lMF.wxVkey=2
var aNF=_mz(z,'textformat',['map',19,'text',1],[],e,s,gg)
_(lMF,aNF)
}
lMF.wxXCkey=1
lMF.wxXCkey=3
_(hIF,oLF)
}
var oJF=_v()
_(cHF,oJF)
if(_oz(z,21,e,s,gg)){oJF.wxVkey=1
var tOF=_n('view')
_rz(z,tOF,'class',22,e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,23,e,s,gg)){ePF.wxVkey=1
var bQF=_mz(z,'textformat',['map',24,'text',1],[],e,s,gg)
_(ePF,bQF)
}
else{ePF.wxVkey=2
var oRF=_mz(z,'createGroup',['bind:clickCreateGroup',26,'bind:showBrowserAgainModal',1,'bind:showTaskSuccessModal',2,'bind:toCreateGroup',3,'createGroupInfo',4,'list',5,'pageId',6,'query',7,'viewagain',8],[],e,s,gg)
var xSF=_mz(z,'textformat',['map',35,'text',1],[],e,s,gg)
_(oRF,xSF)
_(ePF,oRF)
}
ePF.wxXCkey=1
ePF.wxXCkey=3
ePF.wxXCkey=3
_(oJF,tOF)
}
hIF.wxXCkey=1
hIF.wxXCkey=3
hIF.wxXCkey=3
oJF.wxXCkey=1
oJF.wxXCkey=3
}
cHF.wxXCkey=1
cHF.wxXCkey=3
_(oDF,fGF)
}
else if(_oz(z,37,e,s,gg)){oDF.wxVkey=2
}
else if(_oz(z,38,e,s,gg)){oDF.wxVkey=3
var oTF=_n('view')
_rz(z,oTF,'class',39,e,s,gg)
var fUF=_v()
_(oTF,fUF)
if(_oz(z,40,e,s,gg)){fUF.wxVkey=1
var cVF=_n('view')
_rz(z,cVF,'class',41,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,42,e,s,gg)){hWF.wxVkey=1
}
else{hWF.wxVkey=2
var oXF=_mz(z,'textformat',['map',43,'text',1],[],e,s,gg)
_(hWF,oXF)
}
hWF.wxXCkey=1
hWF.wxXCkey=3
_(fUF,cVF)
}
var cYF=_n('view')
_rz(z,cYF,'class',45,e,s,gg)
var l1F=_mz(z,'members',['info',46,'member',1],[],e,s,gg)
_(cYF,l1F)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,48,e,s,gg)){oZF.wxVkey=1
var a2F=_v()
_(oZF,a2F)
if(_oz(z,49,e,s,gg)){a2F.wxVkey=1
var t3F=_mz(z,'textformat',['map',50,'text',1],[],e,s,gg)
_(a2F,t3F)
}
else{a2F.wxVkey=2
var e4F=_n('view')
_rz(z,e4F,'class',52,e,s,gg)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,53,e,s,gg)){b5F.wxVkey=1
var o6F=_mz(z,'view',['bindtap',54,'class',1,'data-rd',2],[],e,s,gg)
var x7F=_mz(z,'textformat',['map',57,'text',1],[],e,s,gg)
_(o6F,x7F)
_(b5F,o6F)
}
else{b5F.wxVkey=2
}
b5F.wxXCkey=1
b5F.wxXCkey=3
_(a2F,e4F)
}
a2F.wxXCkey=1
a2F.wxXCkey=3
a2F.wxXCkey=3
}
else{oZF.wxVkey=2
var o8F=_v()
_(oZF,o8F)
if(_oz(z,59,e,s,gg)){o8F.wxVkey=1
var f9F=_n('view')
_rz(z,f9F,'class',60,e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,61,e,s,gg)){c0F.wxVkey=1
var hAG=_mz(z,'view',['bindtap',62,'class',1,'data-rd',2],[],e,s,gg)
var oBG=_mz(z,'textformat',['map',65,'text',1],[],e,s,gg)
_(hAG,oBG)
_(c0F,hAG)
}
else{c0F.wxVkey=2
}
c0F.wxXCkey=1
c0F.wxXCkey=3
_(o8F,f9F)
}
else{o8F.wxVkey=2
var cCG=_n('view')
_rz(z,cCG,'class',67,e,s,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,68,e,s,gg)){oDG.wxVkey=1
var lEG=_mz(z,'view',['bindtap',69,'class',1,'data-rd',2],[],e,s,gg)
var aFG=_mz(z,'textformat',['map',72,'text',1],[],e,s,gg)
_(lEG,aFG)
_(oDG,lEG)
}
else{oDG.wxVkey=2
}
oDG.wxXCkey=1
oDG.wxXCkey=3
_(o8F,cCG)
}
o8F.wxXCkey=1
o8F.wxXCkey=3
o8F.wxXCkey=3
}
oZF.wxXCkey=1
oZF.wxXCkey=3
oZF.wxXCkey=3
_(oTF,cYF)
fUF.wxXCkey=1
fUF.wxXCkey=3
_(oDF,oTF)
}
else if(_oz(z,74,e,s,gg)){oDF.wxVkey=4
var tGG=_n('view')
_rz(z,tGG,'class',75,e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,76,e,s,gg)){eHG.wxVkey=1
var oJG=_v()
_(eHG,oJG)
if(_oz(z,77,e,s,gg)){oJG.wxVkey=1
}
else if(_oz(z,78,e,s,gg)){oJG.wxVkey=2
}
else if(_oz(z,79,e,s,gg)){oJG.wxVkey=3
}
else{oJG.wxVkey=4
var xKG=_n('view')
var oLG=_v()
_(xKG,oLG)
if(_oz(z,80,e,s,gg)){oLG.wxVkey=1
}
else{oLG.wxVkey=2
var fMG=_n('coupons')
_rz(z,fMG,'prizeInfo',81,e,s,gg)
_(oLG,fMG)
}
oLG.wxXCkey=1
oLG.wxXCkey=3
_(oJG,xKG)
}
oJG.wxXCkey=1
oJG.wxXCkey=3
}
else{eHG.wxVkey=2
}
var bIG=_v()
_(tGG,bIG)
if(_oz(z,82,e,s,gg)){bIG.wxVkey=1
var cNG=_n('view')
_rz(z,cNG,'class',83,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,84,e,s,gg)){hOG.wxVkey=1
var oPG=_v()
_(hOG,oPG)
if(_oz(z,85,e,s,gg)){oPG.wxVkey=1
var cQG=_mz(z,'view',['bindtap',86,'class',1,'data-rd',2],[],e,s,gg)
var oRG=_mz(z,'textformat',['map',89,'text',1],[],e,s,gg)
_(cQG,oRG)
_(oPG,cQG)
}
else{oPG.wxVkey=2
}
oPG.wxXCkey=1
oPG.wxXCkey=3
}
else{hOG.wxVkey=2
var lSG=_v()
_(hOG,lSG)
if(_oz(z,91,e,s,gg)){lSG.wxVkey=1
var aTG=_mz(z,'view',['bindtap',92,'class',1,'data-rd',2],[],e,s,gg)
var tUG=_mz(z,'textformat',['map',95,'text',1],[],e,s,gg)
_(aTG,tUG)
_(lSG,aTG)
}
lSG.wxXCkey=1
lSG.wxXCkey=3
}
hOG.wxXCkey=1
hOG.wxXCkey=3
hOG.wxXCkey=3
_(bIG,cNG)
}
else{bIG.wxVkey=2
var eVG=_n('view')
_rz(z,eVG,'class',97,e,s,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,98,e,s,gg)){bWG.wxVkey=1
var oXG=_v()
_(bWG,oXG)
if(_oz(z,99,e,s,gg)){oXG.wxVkey=1
var xYG=_mz(z,'view',['bindtap',100,'class',1,'data-rd',2],[],e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,103,e,s,gg)){oZG.wxVkey=1
var f1G=_mz(z,'textformat',['map',104,'text',1],[],e,s,gg)
_(oZG,f1G)
}
oZG.wxXCkey=1
oZG.wxXCkey=3
_(oXG,xYG)
}
else{oXG.wxVkey=2
}
oXG.wxXCkey=1
oXG.wxXCkey=3
}
else{bWG.wxVkey=2
var c2G=_v()
_(bWG,c2G)
if(_oz(z,106,e,s,gg)){c2G.wxVkey=1
var h3G=_mz(z,'view',['bindtap',107,'class',1,'data-rd',2],[],e,s,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,110,e,s,gg)){o4G.wxVkey=1
var c5G=_mz(z,'textformat',['map',111,'text',1],[],e,s,gg)
_(o4G,c5G)
}
o4G.wxXCkey=1
o4G.wxXCkey=3
_(c2G,h3G)
}
c2G.wxXCkey=1
c2G.wxXCkey=3
}
bWG.wxXCkey=1
bWG.wxXCkey=3
bWG.wxXCkey=3
_(bIG,eVG)
}
eHG.wxXCkey=1
eHG.wxXCkey=3
bIG.wxXCkey=1
bIG.wxXCkey=3
bIG.wxXCkey=3
_(oDF,tGG)
}
else if(_oz(z,113,e,s,gg)){oDF.wxVkey=5
var o6G=_n('view')
_rz(z,o6G,'class',114,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,115,e,s,gg)){l7G.wxVkey=1
}
else if(_oz(z,116,e,s,gg)){l7G.wxVkey=2
}
else if(_oz(z,117,e,s,gg)){l7G.wxVkey=3
var a8G=_v()
_(l7G,a8G)
if(_oz(z,118,e,s,gg)){a8G.wxVkey=1
}
var t9G=_n('view')
_rz(z,t9G,'class',119,e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,120,e,s,gg)){e0G.wxVkey=1
var bAH=_mz(z,'textformat',['map',121,'text',1],[],e,s,gg)
_(e0G,bAH)
}
else{e0G.wxVkey=2
var oBH=_v()
_(e0G,oBH)
if(_oz(z,123,e,s,gg)){oBH.wxVkey=1
}
var xCH=_mz(z,'task',['bind:catchEndDoTask',124,'bind:clickJoinGroup',1,'bind:joinGroup',2,'bind:showAgainTaskModal',3,'bind:showDoTaskModal',4,'bind:showTaskSuccessModal',5,'bind:showToast',6,'list',7,'pageId',8,'query',9,'taskInfo',10,'viewagain',11,'viewpage',12],[],e,s,gg)
var oDH=_mz(z,'textformat',['map',137,'text',1],[],e,s,gg)
_(xCH,oDH)
_(e0G,xCH)
oBH.wxXCkey=1
}
e0G.wxXCkey=1
e0G.wxXCkey=3
e0G.wxXCkey=3
_(l7G,t9G)
a8G.wxXCkey=1
}
else{l7G.wxVkey=4
}
l7G.wxXCkey=1
l7G.wxXCkey=3
_(oDF,o6G)
}
else if(_oz(z,139,e,s,gg)){oDF.wxVkey=6
}
tAF.wxXCkey=1
eBF.wxXCkey=1
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
oDF.wxXCkey=3
oDF.wxXCkey=3
oDF.wxXCkey=3
oDF.wxXCkey=3
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,140,e,s,gg)){bYE.wxVkey=1
var fEH=_v()
_(bYE,fEH)
var cFH=_oz(z,142,e,s,gg)
var hGH=_gd(x[0],cFH,e_,d_)
if(hGH){
var oHH=_1z(z,141,e,s,gg) || {}
var cur_globalf=gg.f
fEH.wxXCkey=3
hGH(oHH,oHH,fEH,gg)
gg.f=cur_globalf
}
else _w(cFH,x[0],389,22)
}
var oZE=_v()
_(tWE,oZE)
if(_oz(z,143,e,s,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(tWE,x1E)
if(_oz(z,144,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(tWE,o2E)
if(_oz(z,145,e,s,gg)){o2E.wxVkey=1
var cIH=_mz(z,'view',['class',146,'data-switch',1],[],e,s,gg)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,148,e,s,gg)){oJH.wxVkey=1
var lKH=_mz(z,'task',['bind:catchEndDoTask',149,'bind:clickJoinGroup',1,'bind:joinGroup',2,'bind:showAgainTaskModal',3,'bind:showDoTaskModal',4,'bind:showTaskSuccessModal',5,'bind:showToast',6,'list',7,'pageId',8,'query',9,'taskInfo',10,'viewagain',11,'viewpage',12],[],e,s,gg)
var aLH=_mz(z,'textformat',['map',162,'text',1],[],e,s,gg)
_(lKH,aLH)
_(oJH,lKH)
}
else{oJH.wxVkey=2
var tMH=_n('view')
_rz(z,tMH,'class',164,e,s,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,165,e,s,gg)){eNH.wxVkey=1
}
var bOH=_mz(z,'task',['bind:catchEndDoTask',166,'bind:clickJoinGroup',1,'bind:joinGroup',2,'bind:showAgainTaskModal',3,'bind:showDoTaskModal',4,'bind:showTaskSuccessModal',5,'bind:showToast',6,'list',7,'pageId',8,'query',9,'taskInfo',10,'viewagain',11,'viewpage',12],[],e,s,gg)
var oPH=_mz(z,'textformat',['map',179,'text',1],[],e,s,gg)
_(bOH,oPH)
_(tMH,bOH)
eNH.wxXCkey=1
_(oJH,tMH)
}
oJH.wxXCkey=1
oJH.wxXCkey=3
oJH.wxXCkey=3
_(o2E,cIH)
}
var f3E=_v()
_(tWE,f3E)
if(_oz(z,181,e,s,gg)){f3E.wxVkey=1
var xQH=_mz(z,'task',['bind:catchEndDoTask',182,'bind:joinGroup',1,'bind:showAgainTaskModal',2,'bind:showDoTaskModal',3,'bind:showTaskSuccessModal',4,'bind:showToast',5,'list',6,'pageId',7,'query',8,'taskInfo',9,'viewagain',10],[],e,s,gg)
_(f3E,xQH)
}
var c4E=_v()
_(tWE,c4E)
if(_oz(z,193,e,s,gg)){c4E.wxVkey=1
var oRH=_mz(z,'view',['class',194,'data-switch',1],[],e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,196,e,s,gg)){fSH.wxVkey=1
var cTH=_mz(z,'directDoSuccess',['bindclose',197,'data-switch',1,'data-task',2,'isMaster',3,'prizeConfig',4,'rewardInfoList',5],[],e,s,gg)
_(fSH,cTH)
}
else{fSH.wxVkey=2
var hUH=_mz(z,'view',['class',203,'style',1],[],e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,205,e,s,gg)){oVH.wxVkey=1
var oXH=_mz(z,'createGroup',['bind:clickCreateGroup',206,'bind:showBrowserAgainModal',1,'bind:showTaskSuccessModal',2,'bind:toCreateGroup',3,'createGroupInfo',4,'list',5,'pageId',6,'query',7,'viewagain',8],[],e,s,gg)
var lYH=_mz(z,'textformat',['map',215,'text',1],[],e,s,gg)
_(oXH,lYH)
_(oVH,oXH)
}
else{oVH.wxVkey=2
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,217,e,s,gg)){cWH.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',218,e,s,gg)
var e2H=_v()
_(aZH,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_v()
_(o6H,c8H)
if(_oz(z,221,x5H,o4H,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
return o6H
}
e2H.wxXCkey=2
_2z(z,219,b3H,e,s,gg,e2H,'item','index','index')
var t1H=_v()
_(aZH,t1H)
if(_oz(z,222,e,s,gg)){t1H.wxVkey=1
}
t1H.wxXCkey=1
_(cWH,aZH)
}
oVH.wxXCkey=1
oVH.wxXCkey=3
cWH.wxXCkey=1
_(fSH,hUH)
}
fSH.wxXCkey=1
fSH.wxXCkey=3
fSH.wxXCkey=3
_(c4E,oRH)
}
var h5E=_v()
_(tWE,h5E)
if(_oz(z,223,e,s,gg)){h5E.wxVkey=1
var h9H=_mz(z,'createGroup',['bind:showBrowserAgainModal',224,'bind:showTaskSuccessModal',1,'bind:toCreateGroup',2,'createGroupInfo',3,'list',4,'pageId',5,'query',6,'viewagain',7],[],e,s,gg)
_(h5E,h9H)
}
var o6E=_v()
_(tWE,o6E)
if(_oz(z,232,e,s,gg)){o6E.wxVkey=1
var o0H=_n('coupons')
_rz(z,o0H,'prizeInfo',233,e,s,gg)
_(o6E,o0H)
}
var c7E=_v()
_(tWE,c7E)
if(_oz(z,234,e,s,gg)){c7E.wxVkey=1
}
var o8E=_v()
_(tWE,o8E)
if(_oz(z,235,e,s,gg)){o8E.wxVkey=1
var cAI=_mz(z,'scanTaskTip',['bind:close',236,'bind:doScanTask',1,'prizeConfig',2,'taskInfos',3],[],e,s,gg)
_(o8E,cAI)
}
var l9E=_v()
_(tWE,l9E)
if(_oz(z,240,e,s,gg)){l9E.wxVkey=1
var oBI=_mz(z,'directDoSuccess',['bindclose',241,'data-switch',1,'data-task',2,'isMaster',3,'prizeConfig',4,'rewardInfoList',5],[],e,s,gg)
_(l9E,oBI)
}
var a0E=_v()
_(tWE,a0E)
if(_oz(z,247,e,s,gg)){a0E.wxVkey=1
var lCI=_mz(z,'failModal',['bind:close',248,'bind:createGroup',1,'guestCanCreateGroup',2,'info',3,'isMasterType',4,'prizeConfig',5,'toastModalCont',6],[],e,s,gg)
_(a0E,lCI)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
bYE.wxXCkey=1
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
o2E.wxXCkey=3
f3E.wxXCkey=1
f3E.wxXCkey=3
c4E.wxXCkey=1
c4E.wxXCkey=3
h5E.wxXCkey=1
h5E.wxXCkey=3
o6E.wxXCkey=1
o6E.wxXCkey=3
c7E.wxXCkey=1
o8E.wxXCkey=1
o8E.wxXCkey=3
l9E.wxXCkey=1
l9E.wxXCkey=3
a0E.wxXCkey=1
a0E.wxXCkey=3
_(oRE,tWE)
}
oRE.wxXCkey=1
oRE.wxXCkey=3
hQE.pop()
hQE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.wxml'] = [$gwx72_XC_23, './pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.wxml'] = $gwx72_XC_23( './pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},o=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},i=require("../../../../../../common/wqvue/indexv1.2.js"),s=require("./api.js"),n=require("../../../../../../common/login/login.js"),r=t(require("../../../../../../common/userinfo_wqvue.js")),a=require("../../../../../../common/address_api/address_api_v3.js"),u=require("../../../../../../common/navigator.js"),d=t(require("../../../../../../common/toast/toast.js")),c=t(require("../../../../../../common/subscribe-guider/helper.js")),p=require("./report.js"),f=t(require("../common/stream-constants.js")),g=require("../common/zw-report.js"),h=t(require("../../../../../../common/url_utils.js")),l=require("../../../utils.js"),I=function(t){return t&&t.__esModule?t:{default:t}}(require("./utils.js")),b=require("../../../../../../common/utils.js"),m=require("../../../../../../common/localStorage.js"),C=require("../../../../../../common/fe_report/drasdk.js"),v=function(t){return"[object Object]"==Object.prototype.toString.call(t)?0==Object.keys(t).length:!t},T=getApp(),_=I.default||{},y=_.errCodeMessage,E=void 0===y?{}:y,S=_.compareMembers,R=_.resetSubcode,w="https://img14.360buyimg.com/imagetools/jfs/t1/129103/5/20990/28968/625fa3b8E364a3d73/920a97cf57467203.png",x=["","红包","优惠券","京豆","红包","兑换奖励"];new i.WqComponent({properties:{list:Object,query:{type:Object,value:{},observer:function(t,e){this.isFirstInit&&e&&t&&(t.group_id||t.order_id)&&(e.group_id!==t.group_id||e.order_id!==t.order_id)&&this.init(!1,!0)}},pageId:String},data:{info:{},ruleInfo:"",ruleShow:!1,showWarnning:!1,showDoTask:!1,showAgainTask:!1,showTaskSuccess:!1,subscribe:1,isWantToCreateGroup:!1,timeLeft:null,refreshNum:0,joinResult:{},createResult:{},group_id:"",isFirstInit:0,userInfoData:{},taskInfo:{},createGroupInfo:{},showCreateAgainModal:!1,showPrizeListModal:!1,dialogStyle:{},isEndFissionEmited:!1,isBackFromSetting:!1,ddfErrorDialog:{show:!1,content:""},lbsInfo:{authGetting:"loading",locationGetting:"loading",areaId:""},showGuestScanTask:!1,showToastModal:!1,toastModalCont:"",isMasterType:""},computed:{active_id:function(){return this.data.list&&this.data.list.active_id||""},getOrderId:function(){return this.query.order_id||""},getMasterPrize:function(){var t=(this.info||{}).masterRewardInfoList,e=0;return(void 0===t?[]:t).map(function(t,o){e=parseFloat((e+Number(t.discount)).toFixed(12))}),e},getPrizeInfo:function(){var t=(this.info||{}).groupInfo,e=((void 0===t?[]:t)||{}).prizeInfoList,o=void 0===e?[]:e,i=1,s=0;return o.length>0&&(i=o[0].prizeType),o.map(function(t){s=parseFloat((s+Number(t.discount)).toFixed(12))}),{prizeType:i,prizeTotal:s}},prizeConfig:function(){var t=this.info||{},e=t.masterRewardInfoList,o=void 0===e?[]:e,i=t.memberRewardInfoList,s=void 0===i?[]:i,n=null,r=0,a=0;o.length>0&&(n=o[0].prizeType),o.map(function(t,e){r=parseFloat((r+Number(t.discount)).toFixed(12))}),s.map(function(t,e){a=parseFloat((a+Number(t.discount)).toFixed(12))});var u=this.info.groupInfo||{},d=u.groupType,c=u.groupStatus;if(3==n)return{total:1==d?r:a,iconImg:"https://img10.360buyimg.com/imagetools/jfs/t1/221508/39/14503/11460/625fa3b4E96a9eae7/c4405abf176515e6.png",bigIconImg:"https://img14.360buyimg.com/imagetools/jfs/t1/131778/9/28463/31973/625fa3b4E50371106/839e3bd6ce1f848f.png",prizeType:n,flag:"京豆"};if(1==n||4==n)return{total:1==d?r:a,iconImg:"https://img11.360buyimg.com/imagetools/jfs/t1/102539/12/29013/14153/625fa3b6E3940158a/008fa73d2801cf85.png",bigIconImg:"https://img14.360buyimg.com/imagetools/jfs/t1/127110/31/21041/41096/625fa3b4E4091777c/7dfa20167bcee50c.png",prizeType:n,flag:"元"};if(5==n)return{total:1==d?r:a,iconImg:"https://img14.360buyimg.com/imagetools/jfs/t1/189299/19/29235/11902/63520a6fEf907cf78/3c4d7d134425b942.png",bigIconImg:"https://img11.360buyimg.com/imagetools/jfs/t1/215458/40/21953/38752/63520a6fE0b78a67f/aa4a75ea4a6b93a5.png",prizeType:n,flag:""};if(2==n&&o.length>0){var p=0;if(d&&3==c&&this.info.groupInfo&&this.info.groupInfo.prizeInfoList){var f=this.info.groupInfo.prizeInfoList||[];f.length>0&&f.map(function(t){p=parseFloat((p+Number(t.discount)).toFixed(12))})}else p=r;return{total:p,iconImg:"https://img11.360buyimg.com/imagetools/jfs/t1/187308/28/23765/8642/625fa3bbE22dd73b3/a641089fdfed5911.png",bigIconImg:"https://img10.360buyimg.com/imagetools/jfs/t1/193367/9/23587/29158/625fa3b5Ee3f43230/937dc4c29276cc53.png",prizeType:n,flag:"元"}}},guestPrizeConfig:function(){var t=this.info||{},e=t.masterRewardInfoList,o=void 0===e?[]:e,i=t.memberRewardInfoList,s=void 0===i?[]:i,n=(this.info.groupInfo||{}).groupType,r=null,a=0,u=0,d="";return o.length>0&&(r=o[0].prizeType),s.length>0&&(d=s[0].prizeName),o.map(function(t,e){a=parseFloat((a+Number(t.discount)).toFixed(12))}),s.map(function(t,e){u=parseFloat((u+Number(t.discount)).toFixed(12))}),1==r||3==r||4==r||5==r?{total:1==n?a:u,prizeName:d}:2==r&&o.length>0?{total:a,prizeName:d}:void 0},masterPrizeConfig:function(){var t=(this.info||{}).masterRewardInfoList,e=0;return(void 0===t?[]:t).map(function(t){e=parseFloat((e+Number(t.discount)).toFixed(12))}),{total:e}},popTips:function(){var t=(this.info||{}).masterRewardInfoList,e=void 0===t?[]:t,o=(this.info.groupInfo||{}).groupType,i=null;return e.length>0&&(i=e[0].prizeType),1==o?2==i&&e.length>1?{state:!0,rd:"72",text:"优惠券包"}:2==i?{state:!1,rd:"",text:e&&e[0].quota?"满"+e[0].quota+"元可用":"团长奖励"}:{state:!1,rd:"",text:"团长奖励"}:2==i?{state:!1,rd:"",text:"团长奖励"}:{state:!1,rd:"",text:"团员奖励"}},masterPopTips:function(){var t=(this.info||{}).masterRewardInfoList,e=void 0===t?[]:t,o=null;return e.length>0&&(o=e[0].prizeType),2==o&&e.length>1?{state:!0,rd:"72",text:"优惠券包"}:2==o?{state:!1,rd:"",text:e&&e[0].quota?"满"+e[0].quota+"元可用":"团长奖励"}:{state:!1,rd:"",text:"团长奖励"}},masterError:function(){var t=this.info,e=void 0===t?{}:t,o=this.joinResult,i=void 0===o?{}:o,s=this.createResult,n=void 0===s?{}:s,r=(this.info||{}).masterRewardInfoList,a=void 0===r?[]:r,u=null;a.length>0&&(u=a[0].prizeType);var d=x[u];return 1012==e.subCode||1012==i.subCode||1012==n.subCode||1010==e.subCode||1010==i.subCode||1010==n.subCode?{tipsIcon:w,tipsText:"很遗憾，活动已结束，下次再来吧~"}:1011==e.subCode||1011==i.subCode||1011==n.subCode?{tipsIcon:w,tipsText:"很遗憾，活动还未开始，先去逛逛吧~"}:e.activityInfo&&1021==e.activityInfo.subCode?{tipsIcon:w,tipsText:"很遗憾，"+(d||"奖品")+"已抢光，下次再来吧～"}:e.userInfo&&0==e.userInfo.canCreateGroup?1015==e.userInfo.noCreateGroupReason?{tipsIcon:w,tipsText:"抱歉，您开团次数已达上限，下次再来吧"}:1014==e.userInfo.noCreateGroupReason||1016==e.userInfo.noCreateGroupReason?{tipsIcon:w,tipsText:"抱歉，您今日开团次数已达上限，明天再来吧"}:1050==e.userInfo.noCreateGroupReason?{tipsIcon:w,tipsText:"抱歉，您当前无法参与该活动，去逛会场吧"}:{tipsIcon:w,tipsText:"开团资格已用完，下次再来吧～"}:1015==n.subCode?{tipsIcon:w,tipsText:"抱歉，您开团次数已达上限，下次再来吧"}:1014==n.subCode||1016==n.subCode?{tipsIcon:w,tipsText:"抱歉，您今日开团次数已达上限，明天再来吧"}:1050==n.subCode?{tipsIcon:w,tipsText:"抱歉，您当前无法参与该活动，去逛会场吧"}:1061==n.subCode?{tipsIcon:w,tipsText:this.getLimitAreaText.masterText}:1061==i.subCode?{tipsIcon:w,tipsText:this.getLimitAreaText.guestText}:1021==e.subCode||1021==i.subCode||1021==n.subCode?{tipsIcon:w,tipsText:"很遗憾，"+(d||"奖品")+"已抢光，下次再来吧～"}:{tipsIcon:"https://img14.360buyimg.com/imagetools/jfs/t1/155237/25/21657/35137/625fa3b7Eabb83497/e6aa6d777437debc.png",tipsText:"活动太火爆了，继续逛逛吧～"}},guestError:function(){var t=this.info,e=void 0===t?{}:t,o=this.joinResult,i=void 0===o?{}:o,s=(this.info||{}).masterRewardInfoList,n=void 0===s?[]:s,r=null;n.length>0&&(r=n[0].prizeType);var a=x[r];return 1021==i.subCode?{tipsIcon:w,tipsText:"很遗憾，"+(a||"奖品")+"已抢光，下次再来吧～"}:1023==i.subCode?{tipsIcon:w,tipsText:"抱歉，您参团次数已达上限，下次再来吧"}:1024==i.subCode||1027==i.subCode?{tipsIcon:w,tipsText:"抱歉，您今日参团次数已达上限，明天再来吧"}:1025==i.subCode?{tipsIcon:w,tipsText:"抱歉，您已经为Ta助力过啦"}:1026==i.subCode?{tipsIcon:w,tipsText:"抱歉，您今日已经为Ta助力，明天再来吧"}:1050==i.subCode?{tipsIcon:w,tipsText:"抱歉，您当前无法参与该活动，去逛会场吧"}:1061==i.subCode||this.restrictSameArea?{tipsIcon:w,tipsText:this.getLimitAreaText.guestText}:1013==i.subCode||e.basicGroupInfo&&2==e.basicGroupInfo.groupStatus?{tipsIcon:w,tipsText:"来晚一步，该团已过期"}:-1==i.subCode||1==i.subCode?{tipsIcon:"https://img14.360buyimg.com/imagetools/jfs/t1/155237/25/21657/35137/625fa3b7Eabb83497/e6aa6d777437debc.png",tipsText:"活动太火爆了，继续逛逛吧"}:e.groupInfo&&4==e.groupInfo.groupStatus?{tipsIcon:w,tipsText:"很遗憾，领取"+(a||"奖品")+"失败"}:1017==i.subCode||e.basicGroupInfo&&(3==e.basicGroupInfo.groupStatus||4==e.basicGroupInfo.groupStatus)?{tipsIcon:w,tipsText:"来晚一步，好友的团已满员"}:e.userInfo&&0==e.userInfo.canJoinGroup?1023==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"抱歉，您参团次数已达上限，下次再来吧"}:1024==e.userInfo.noJoinGroupReason||1027==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"抱歉，您今日参团次数已达上限，明天再来吧"}:1025==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"抱歉，您已经为Ta助力过啦"}:1026==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"抱歉，您今日已经为Ta助力，明天再来吧"}:1050==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"抱歉，您当前无法参与该活动，去逛会场吧"}:{tipsIcon:w,tipsText:"参团资格已用完，下次再来吧"}:void 0},shortFloorMasterError:function(){var t=this.info,e=void 0===t?{}:t,o=this.joinResult,i=void 0===o?{}:o,s=this.createResult,n=void 0===s?{}:s,r=(this.info||{}).masterRewardInfoList,a=void 0===r?[]:r,u=null;a.length>0&&(u=a[0].prizeType);var d=x[u];return 1012==e.subCode||1012==i.subCode||1012==n.subCode||1010==e.subCode||1010==i.subCode||1010==n.subCode?{tipsIcon:w,tipsText:"活动已结束,下次再来吧~"}:1011==e.subCode||1011==i.subCode||1011==n.subCode?{tipsIcon:w,tipsText:"活动未开始,先去逛逛吧~"}:e.activityInfo&&1021==e.activityInfo.subCode||0==e.prizeRemain?{tipsIcon:w,tipsText:(d||"奖品")+"已抢光,下次再来吧～"}:e.userInfo&&0==e.userInfo.canCreateGroup?1015==e.userInfo.noCreateGroupReason?{tipsIcon:w,tipsText:"您开团次数已满,下次再来吧"}:1014==e.userInfo.noCreateGroupReason||1016==e.userInfo.noCreateGroupReason?{tipsIcon:w,tipsText:"您今日开团次数已满,明天再来吧"}:1050==e.userInfo.noCreateGroupReason?{tipsIcon:w,tipsText:"您当前无法参与,去逛会场吧"}:{tipsIcon:w,tipsText:"开团资格已用完,下次再来吧～"}:1015==n.subCode?{tipsIcon:w,tipsText:"您开团次数已满,下次再来吧"}:1014==n.subCode||1016==n.subCode?{tipsIcon:w,tipsText:"您今日开团次数已满,明天再来吧"}:1050==n.subCode?{tipsIcon:w,tipsText:"您当前无法参与,去逛会场吧"}:1061==n.subCode?{tipsIcon:w,tipsText:this.getLimitAreaText.masterText}:1061==i.subCode?{tipsIcon:w,tipsText:this.getLimitAreaText.guestText}:1021==e.subCode||1021==i.subCode||1021==n.subCode||0==e.prizeRemain?{tipsIcon:w,tipsText:(d||"奖品")+"已抢光,下次再来吧～"}:{tipsIcon:"https://img14.360buyimg.com/imagetools/jfs/t1/155237/25/21657/35137/625fa3b7Eabb83497/e6aa6d777437debc.png",tipsText:"活动太火爆了，继续逛逛吧～"}},shortFloorGuestError:function(){var t=this.info,e=void 0===t?{}:t,o=this.joinResult,i=void 0===o?{}:o,s=(this.info||{}).masterRewardInfoList,n=void 0===s?[]:s,r=null;n.length>0&&(r=n[0].prizeType);var a=x[r];return 1021!=i.subCode&&(0!=i.subCode||i.data&&i.data.prizeInfoList&&i.data.prizeInfoList.length>0)?1023==i.subCode?{tipsIcon:w,tipsText:"您参团次数已满,下次再来吧"}:1024==i.subCode||1027==i.subCode?{tipsIcon:w,tipsText:"您今日参团次数已满,明天再来吧"}:1025==i.subCode?{tipsIcon:w,tipsText:"您已经为Ta助力过啦"}:1026==i.subCode?{tipsIcon:w,tipsText:"您今日已经为Ta助力,明天再来吧"}:1050==i.subCode?{tipsIcon:w,tipsText:"您当前无法参与,去逛会场吧"}:1061==i.subCode||this.restrictSameArea?{tipsIcon:w,tipsText:this.getLimitAreaText.guestText}:1013==i.subCode?{tipsIcon:w,tipsText:"来晚一步,该团已过期"}:-1==i.subCode||1==i.subCode?{tipsIcon:"https://img14.360buyimg.com/imagetools/jfs/t1/155237/25/21657/35137/625fa3b7Eabb83497/e6aa6d777437debc.png",tipsText:"活动太火爆了,继续逛逛吧"}:e.groupInfo&&e.groupInfo.groupType?1==e.groupInfo.groupType?{tipsIcon:w,tipsText:"无法为自己助力~"}:2==e.groupInfo.groupType?{tipsIcon:w,tipsText:"您已经为Ta助力过啦"}:void 0:1011==e.subCode?{tipsIcon:w,tipsText:"活动还未开始,先去逛逛吧~"}:1012==e.subCode||1010==e.subCode?{tipsIcon:w,tipsText:"活动已结束,下次再来吧~"}:e.basicGroupInfo&&2==e.basicGroupInfo.groupStatus?{tipsIcon:w,tipsText:"来晚一步,该团已过期"}:1017==i.subCode||e.basicGroupInfo&&(3==e.basicGroupInfo.groupStatus||4==e.basicGroupInfo.groupStatus)?{tipsIcon:w,tipsText:"来晚一步,好友的团已满员"}:0===e.prizeRemain?{tipsIcon:w,tipsText:"来晚啦，活动奖品已发完~"}:e.userInfo&&0==e.userInfo.canJoinGroup?1023==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"您参团次数已满,下次再来吧"}:1024==e.userInfo.noJoinGroupReason||1027==e.userInfo.noJoinGroupReason?(console.log("info.userInfo.noJoinGroupReason",e.userInfo.noJoinGroupReason),{tipsIcon:w,tipsText:"您今日参团次数已满,明天再来吧"}):1025==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"您已经为Ta助力过啦"}:1026==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"您今日已经为Ta助力,明天再来吧"}:1050==e.userInfo.noJoinGroupReason?{tipsIcon:w,tipsText:"您当前无法参与,去逛会场吧"}:{tipsIcon:w,tipsText:"参团资格已用完,下次再来吧"}:{tipsIcon:w,tipsText:"活动太火爆了，继续逛逛吧～"}:{tipsIcon:w,tipsText:(a||"奖品")+"已抢光,下次再来吧～"}},validTimeLeft:function(){var t=this;return this.timeLeft&&this.timeLeft>0?["h","m","s"].map(function(e){var o=0;return(o="h"==e?Math.floor(t.timeLeft/3600):"m"==e?Math.floor(t.timeLeft%3600/60):t.timeLeft%60)<10&&(o="0"+o),o}).join(":"):"00:00:00"},member:function(){var t={showMaster:!1,master:null,member:[]},e=(v(this.info)?{activityInfo:{groupNum:1}}:this.info).activityInfo,o=void 0===e?{}:e;this.info.groupInfo&&this.info.groupInfo.memberList instanceof Array&&(this.info.groupInfo.memberList.sort(S),this.info.groupInfo.memberList.forEach(function(e){1==e.masterTag&&(t.master={avatar:e.headImage,name:e.nickname})}),t.member=this.info.groupInfo.memberList);var i=this.info.basicGroupInfo;if(t.showMaster=!!t.master||i&&i.masterHeadImage,1==this.showBlock?t.showMaster=!1:(!this.query.group_id||this.info.groupInfo&&1==this.info.groupInfo.groupType)&&2==this.showBlock&&(t.showMaster=!1),t.showMaster){if(this.info.groupInfo&&"number"==typeof this.info.groupInfo.waitGroupNum&&this.info.groupInfo.waitGroupNum>0&&t.member.length<o.groupNum)for(var s=0;s<this.info.groupInfo.waitGroupNum;s++)t.member.push({isEmpty:!0})}else if(t.member=[],o.groupNum>0)for(var n=0;n<o.groupNum;n++)t.member.push({isEmpty:!0});return t.member.length>6&&(t.member=t.member.slice(0,4).concat(t.member.slice(-2))),t},showBlock:function(){var t=this.info,e=void 0===t?{}:t,i=this.joinResult,s=void 0===i?{}:i,n=this.createResult,r=void 0===n?{}:n,a=this.lbsInfo,u=void 0===a?{}:a;return 100==e.subCode||106==e.subCode||109==e.subCode||1010==e.subCode||1012==e.subCode||1021==e.subCode||1011==e.subCode||100==s.subCode||106==s.subCode||109==s.subCode||1010==s.subCode||1012==s.subCode||1021==s.subCode||1011==s.subCode||1060==s.subCode||1061==s.subCode||100==r.subCode||106==r.subCode||109==r.subCode||1010==r.subCode||1012==r.subCode||1021==r.subCode||1011==r.subCode||1014==r.subCode||1015==r.subCode||1016==r.subCode||1050==r.subCode||1060==r.subCode||1061==r.subCode||!this.query.group_id&&e.userInfo&&0==e.userInfo.canCreateGroup&&v(e.groupInfo)?(1011!=e.subCode&&1010!=e.subCode&&1012!=e.subCode&&106!=e.subCode&&109!=e.subCode||(this.info.activityInfo=o({},e.activityInfo,{subCode:e.subCode})),(e.userInfo&&0==e.userInfo.canCreateGroup||1050==r.subCode||1014==r.subCode||1015==r.subCode||1016==r.subCode)&&((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)),2):"reject"==u.authGetting||"fail"==u.locationGetting?7:102==e.subCode||0==e.subCode&&!this.query.group_id&&v(e.groupInfo)&&e.userInfo&&1==e.userInfo.canCreateGroup?1:1023==s.subCode||1024==s.subCode||1025==s.subCode||1026==s.subCode||1027==s.subCode||1013==s.subCode||1017==s.subCode?(1023!=s.subCode&&1024!=s.subCode&&1025!=s.subCode&&1026!=s.subCode&&1027!=s.subCode||((0,p.addPtagExposure)(56),this.reportExpo(f.NO_USERLABEL_JION_EXPO)),this.isWantToCreateGroup?(this.restrictLabelCreate&&((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)),1):4):0==e.subCode&&v(e.groupInfo)&&e.basicGroupInfo&&(3==e.basicGroupInfo.groupStatus||4==e.basicGroupInfo.groupStatus||2==e.basicGroupInfo.groupStatus)?this.isWantToCreateGroup?(this.restrictLabelCreate&&((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)),1):4:0!=e.subCode||v(e.groupInfo)||1!=e.groupInfo.groupStatus&&2!=e.groupInfo.groupStatus?0!=e.subCode||(v(e.groupInfo)||1==e.groupInfo.groupStatus)&&(v(s)||0==s.subCode&&!v(e.groupInfo))?1==e.subCode||-1==e.subCode?(this.info.activityInfo={subCode:e.subCode},2):0==e.subCode&&this.query.group_id&&v(e.groupInfo)&&e.basicGroupInfo&&1==e.basicGroupInfo.groupStatus&&0==e.prizeRemain?(this.info.activityInfo=o({},e.activityInfo,{subCode:1021}),2):this.query.group_id&&e.userInfo&&0==e.userInfo.canJoinGroup&&v(e.groupInfo)?this.isWantToCreateGroup?(this.restrictLabelCreate&&((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)),1):4:0==e.subCode&&v(e.groupInfo)&&e.basicGroupInfo&&1==e.basicGroupInfo.groupStatus?(this.restrictLabelJoin&&((0,p.addPtagExposure)(56),this.reportExpo(f.NO_USERLABEL_JION_EXPO)),6):2:this.isWantToCreateGroup?(this.restrictLabelCreate&&((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)),1):(1050==s.subCode&&((0,p.addPtagExposure)(56),this.reportExpo(f.NO_USERLABEL_JION_EXPO)),4):this.isWantToCreateGroup?(this.restrictLabelCreate&&((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)),1):(1==e.groupInfo.groupType&&1==e.groupInfo.groupStatus&&((0,p.addPtagExposure)(5),this.reportExpo(f.MATER_INVITATIONEXPO)),3)},textFormatMap:function(){var t=this.info,e=(v(t)?{activityInfo:{groupNum:1}}:t).activityInfo,o=void 0===e?{}:e;return{master_prize:this.getMasterPrize,group_num:o.groupNum,group_num_1:o.groupNum-1,create_duration:o.showContent?o.showContent.browseCreateTaskDuration:"",join_duration:o.showContent?o.showContent.browseTaskDuration:""}},restrictGusterToMasterFlag:function(){var t=this.info,e=void 0===t?{}:t,o=(e||{}).userInfo,i=void 0===o?{}:o;return e.activityInfo&&(!(!i.existMasterGroupIng||3===e.activityInfo.activeType)||1==e.activityInfo.memberToMasterSwitch)&&!!this.query.group_id},restrictMasterCreateAgain:function(){var t=this.info,e=(t=void 0===t?{}:t).activityInfo,o=void 0===e?{}:e;return o&&1==o.masterCreateAgainSwitch},restrictLabelCreate:function(){var t=this.info,e=(t=void 0===t?{}:t).activityInfo,o=void 0===e?{}:e,i=t.userInfo,s=void 0===i?{}:i;return o.userLabelInfo&&1==o.userLabelInfo.isSetUserLabelCreate&&0==s.canCreateGroupUserLabel},restrictLabelJoin:function(){var t=this.info,e=(t=void 0===t?{}:t).activityInfo,o=void 0===e?{}:e,i=t.groupInfo,s=void 0===i?{}:i,n=t.userInfo,r=void 0===n?{}:n;return o.userLabelInfo&&1==o.userLabelInfo.isSetUserLabelJoin&&v(s)&&0==r.canJoinGroupUserLabel},restrictSameArea:function(){var t=this.info,e=(t=void 0===t?{}:t).activityInfo,o=void 0===e?{}:e,i=this.lbsInfo,s=void 0===i?{}:i;return o&&o.lbsSwitch&&o.lbsAreaId&&o.lbsAreaName&&s&&s.areaId&&"allow"==s.authGetting&&"success"==s.locationGetting&&0!==s.areaId.indexOf(o.lbsAreaId)},getLimitAreaName:function(){var t=this.info,e=(t=void 0===t?{}:t).activityInfo,o=void 0===e?{}:e;return o&&o.lbsAreaName&&o.lbsAreaName.replace(/_/g,"")||""},getLimitAreaText:function(){return{masterText:"仅【"+this.getLimitAreaName+"】用户可参与活动",guestText:"您不在【"+this.getLimitAreaName+"】内，无法为您的好友助力"}},getNoAreaText:function(){var t=this.info.groupInfo,e=void 0===t?{}:t,o="未获取位置信息，无法参与同城裂变";return this.query.group_id&&1!=e.groupType&&(o="未获取位置信息，无法为同城好友助力"),{text:o}},shortFloorPrizeConfig:function(){console.log("shortFloorPrizeConfig----");var t=this.shortFloorType,e=this.joinResult,o=void 0===e?{}:e,i=this.info||{},s=i.masterRewardInfoList,n=void 0===s?[]:s,r=i.memberRewardInfoList,a=void 0===r?[]:r,u=this.info.groupInfo||{},d=u.groupType,c=void 0===d?1:d,p=u.prizeInfoList,f=null,g=null,h=0,l=0,I=0;n.length>0&&(f=n[0].prizeType),a.length>0&&(g=a[0].prizeType),p&&p.length>0&&p.map(function(t,e){I=parseFloat((I+Number(t.prizeAmount)).toFixed(12))}),n.map(function(t,e){h=parseFloat((h+Number(t.discount)).toFixed(12))}),a.map(function(t,e){l=parseFloat((l+Number(t.discount)).toFixed(12))});var b=(this.info.basicGroupInfo||{}).groupStatus,m=void 0===b?"":b,C=t?f:g;if(3==C)return{total:t?h:0==I?l:I,masterPrize:h,icon:3==m?"https://img10.360buyimg.com/imagetools/jfs/t1/243308/8/3835/10209/660b70f9F0b140af1/5157e61750efde43.png":"https://img11.360buyimg.com/imagetools/jfs/t1/241238/31/6835/9427/660b70f8F510f0f0e/4bc97cf4d955a329.png",prizeType:C,guestIcon:0==o.subCode?"https://img10.360buyimg.com/imagetools/jfs/t1/243308/8/3835/10209/660b70f9F0b140af1/5157e61750efde43.png":"https://img11.360buyimg.com/imagetools/jfs/t1/241238/31/6835/9427/660b70f8F510f0f0e/4bc97cf4d955a329.png",groupType:c,flag:"京豆"};if(1==C||4==C)return{total:t?h:0==I?l:I,masterPrize:h,icon:3==m?"https://img14.360buyimg.com/imagetools/jfs/t1/157032/17/43499/6961/660b70f9F8352682e/0c21ea66164010c8.png":"https://img10.360buyimg.com/imagetools/jfs/t1/160978/23/43826/10104/660b70f9Fec03a903/97853a809b5aef0a.png",guestIcon:0==o.subCode?"https://img14.360buyimg.com/imagetools/jfs/t1/157032/17/43499/6961/660b70f9F8352682e/0c21ea66164010c8.png":"https://img10.360buyimg.com/imagetools/jfs/t1/160978/23/43826/10104/660b70f9Fec03a903/97853a809b5aef0a.png",prizeType:C,groupType:c,flag:"红包"};if(2==C&&(n.length>0||a.length>0)){var v=0;if(c&&3==m&&this.info.groupInfo&&this.info.groupInfo.prizeInfoList){var T=this.info.groupInfo.prizeInfoList||[];T.length>0&&T.map(function(t){v=parseFloat((v+Number(t.discount)).toFixed(12))})}else v=t?h:0==I?l:I;return{total:v,masterPrize:h,icon:3==m?"https://img13.360buyimg.com/imagetools/jfs/t1/130564/31/44016/8921/663cb5f7Fb3e94425/9947d49f5367d56d.png":"https://img13.360buyimg.com/imagetools/jfs/t1/249872/39/6644/7694/660b70faFd383acc5/811503049de2a94e.png",guestIcon:0==o.subCode?"https://img13.360buyimg.com/imagetools/jfs/t1/130564/31/44016/8921/663cb5f7Fb3e94425/9947d49f5367d56d.png":"https://img13.360buyimg.com/imagetools/jfs/t1/249872/39/6644/7694/660b70faFd383acc5/811503049de2a94e.png",prizeType:C,groupType:c,flag:"优惠券"}}},shortFloorType:function(){var t=this.query||{},e=t.ref,o=t.group_id,i=void 0===o?"":o,s=this.info,n=void 0===s?{}:s;return"my"==e||!i||(!i||!v(n.groupInfo))&&(!i||"2"!=n.groupInfo.groupType)},shortGuestText:function(){var t=this.info,e=void 0===t?{}:t,o=this.restrictSameArea;return void 0==this.joinResult.subCode&&(o||e.basicGroupInfo&&1!=e.basicGroupInfo.groupStatus||e.userInfo&&0==e.userInfo.canJoinGroup&&0!=e.userInfo.noJoinGroupReason)},shortMasterBtnShow:function(){var t=this.showBlock,e=this.info,o=void 0===e?{}:e,i=this.restrictMasterCreateAgain;return 1==t||(3==t||4==t)&&o.userInfo&&1==o.userInfo.canCreateGroup&&!(o.userInfo.existMasterGroupIng&&3!==o.activityInfo.activeType)&&!i},shortGuestBtnShow:function(){var t=this.info,e=void 0===t?{}:t;return!this.restrictGusterToMasterFlag&&e.userInfo&&1==e.userInfo.canCreateGroup&&!(!e.groupInfo||!e.groupInfo.groupType)},shortGuestPrizeFail:function(){var t=this.joinResult,e=void 0===t?{}:t,o=this.info,i=void 0===o?{}:o;return i.groupInfo&&4==i.groupInfo.groupStatus||void 0==e.subCode&&i.groupInfo&&i.groupInfo.prizeInfoList&&i.groupInfo.prizeInfoList.length>0},shortGuestGiveFail:function(){var t=this.joinResult,e=void 0===t?{}:t;return void 0!=e.subCode&&0!=e.subCode||0==e.subCode&&!(e.data&&e.data.prizeInfoList&&e.data.prizeInfoList.length>0)}},ready:function(){var t=this;console.info("props jdc-superfission",this.properties),this.init(),this.data.list&&"3"!=this.data.list.styleType&&this.initRuleInfo(),this.groupCountDown(),this.initDialogStyle(),T.event.off("market:index:onShareAppMessage"),T.event.on("market:index:onShareAppMessage",this.onShareAppMessage.bind(this)),T.event.off("market:index:onShareAppMessage:"+this.data.pageId),T.event.on("market:index:onShareAppMessage:"+this.data.pageId,this.onShareAppMessage.bind(this)),T.event.off("market:index:onShow"),T.event.on("market:index:onShow",function(){t.onShow()}),T.event.off("market:index:fission:openRule"),T.event.on("market:index:fission:openRule",this.onOpenRule.bind(this)),this.getCurrentLocation=(0,b.throttle)(this.getCurrentLocation,5e3)},methods:{init:function(t,e){var i=this;console.log("🚀 ~ init ~ list:",this.data.list),(0,n.getLoginPromise)({mode:"silent"}).catch(function(t){return t}).then(function(){var s=i.active_id,r=i.query||{},a=r.ref,u=r.group_id,c=void 0===u?"":u,g=r.order_id,h=void 0===g?"":g;"my"==a||e?i.getSuperFissionInfo({active_id:s,group_id:c,order_id:h}).then(function(){var t=i.info,o=void 0===t?{}:t;o&&o.activityInfo&&o.activityInfo.lbsSwitch?i.getCurrentLocation().then(function(t){i.handleMasterDialog(e)}).catch(function(t){i.handleMasterDialog(e)}):i.handleMasterDialog(e)}):c?((0,p.addPtag)(11),i.reportClick(f.SHARE_CARD),i.group_id=c,i.getSuperFissionInfo({active_id:s,group_id:c,order_id:h}).then(function(){var e=i.info,r=void 0===e?{}:e,a=r||{},u=a.groupInfo,p=void 0===u?{}:u,f=a.basicGroupInfo,g=void 0===f?{}:f,h=a.userInfo,l=void 0===h?{}:h;if(p.groupType){var I=p.groupType;i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:1==I?"":"hasAssistant",content:1==I?"无法为自己助力":"您已助力过,无法再次助力"})}else if(1010!=r.subCode&&1012!=r.subCode){var b=g.groupStatus;if(2!==b){if(3!==b&&4!==b)return 0===r.prizeRemain?(i.info.activityInfo=o({},r.activityInfo,{subCode:1021}),void i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:r.subCode,content:"来晚啦，活动奖品已发完，去逛逛别的吧"})):t||102!=r.subCode?void(106!=r.subCode&&109!=r.subCode?r.activityInfo?0!=l.canJoinGroup?i.restrictLabelJoin?i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:r.subCode,content:"没有参团资格，去看看其他活动吧"}):r.activityInfo&&r.activityInfo.showContent?r.activityInfo.lbsSwitch?i.getCurrentLocation().then(function(t){i.restrictSameArea?i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:r.subCode,content:i.getLimitAreaText.guestText}):r.activityInfo.showContent.isGuestAutoAssist?r.activityInfo.showContent.guestAutoAssistTaskDuration?i.setData({showGuestScanTask:!0}):i.joinGroup({detail:{group_id:c,active_id:s}}):i.initToShowDoTaskModal()}).catch(function(t){var e=t.hadToast;!(void 0!==e&&e)&&i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:r.subCode,content:i.getNoAreaText.text})}):r.activityInfo.showContent.isGuestAutoAssist?r.activityInfo.showContent.guestAutoAssistTaskDuration?i.setData({showGuestScanTask:!0}):i.joinGroup({detail:{group_id:c,active_id:s}}):i.initToShowDoTaskModal():i.endFissionCycle():l.noJoinGroupReason&&E[l.noJoinGroupReason]?i.showGuestErrorMsg({icon:"",subCode:l.noJoinGroupReason,content:E[l.noJoinGroupReason].content}):i.showGuestErrorMsg({icon:"",subCode:r.subCode,content:"参团资格已用完，下次再来吧"}):i.endFissionCycle():i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:r.subCode,content:"活动太火爆了，继续逛逛吧"})):(0,n.doLogin)({loginColor:{biz:"pjdsyh"}}).then(function(){return i.init(!0)});i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:1017,content:"来晚啦，该团已满员，去逛逛别的吧"})}else i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:"isEnding",content:"来晚啦，团已结束，去逛逛别的吧"})}else i.showGuestErrorMsg({icon:d.ICON.FAIL,subCode:r.subCode,content:"来晚啦，活动已结束，去逛逛别的吧"})})):i.getSuperFissionInfo({active_id:s,order_id:h}).then(function(){var t=i.info,e=void 0===t?{}:t;e&&e.activityInfo&&e.activityInfo.lbsSwitch?i.getCurrentLocation().then(function(t){i.handleMasterDialog()}).catch(function(t){i.handleMasterDialog()}):i.handleMasterDialog()})})},initToShowDoTaskModal:function(){this.showDoTask=!0,(0,p.addPtagExposure)(34),(0,p.addPtagExposure)(52),this.reportExpo(f.JION_CURTAIN_EXPO)},initRuleInfo:function(){var t=this,e={activeId:this.active_id};(0,s.getRuleInfo)(e).then(function(e){0===e.code&&0===e.subCode&&(t.ruleInfo=e.data)}).catch(function(t){})},getLbsAuthResult:function(){var t=this;return new Promise(function(e,o){(0,a.getLbsAuthStatus)().then(function(i){console.log("getLbsAuthStatus: 0-用户未授权 1-用户已同意授权 2-用户已拒绝授权 ",i),1!=i?(0,a.getWxAuthorize)().then(function(t){e()}).catch(function(e){0==i&&t.reportClick(f.REFUSE_LOCATION),o(e)}):e()}).catch(function(t){o(t)})})},getCurrentLocation:function(){var t=this,e={authGetting:"reject",locationGetting:"fail"};return new Promise(function(i,s){var n=r.getAddress();t.lbsInfo&&"allow"==t.lbsInfo.authGetting&&"success"==t.lbsInfo.locationGetting&&t.lbsInfo.areaId?i(n):(t.lbsInfo={authGetting:"loading",locationGetting:"loading"},t.getLbsAuthResult().then(function(u){(0,a.getLocation)().then(function(e){if(e.areaId&&e.areaName){var o={addressId:e.adid||e.addressId||0,areaId:e.areaId||"1_72_2819_0",areaName:e.areaName||"北京_朝阳区_三环_",addressName:e.addressName||"",coordinate:[e.longitude,e.latitude].join(",")||""};console.log("%c 定位成功后的lbsLocation: ","color: yellow",e,o),t.lbsInfo={authGetting:"allow",locationGetting:"success",areaId:o.areaId},r.updateAddress(o),i(o)}else console.log("%c 定位失败1: ","color: yellow",n),t.lbsInfo={authGetting:"reject",locationGetting:"fail"},s(n)}).catch(function(i){var r=!1;!i||"getLocation:fail:ERROR_NOCELL&WIFI_LOCATIONSWITCHOFF"!=i.errMsg&&"getLocation:fail system permission denied"!=i.errMsg&&"getLocation:fail:system permission denied"!=i.errMsg||(r=!0,d.show({icon:d.ICON.FAIL,content:"请在系统设置中打开定位服务",page:t})),t.lbsInfo=e,s(o({},n,{hadToast:r}))})}).catch(function(){t.lbsInfo=e,s(null)}))})},toReportBtnPtag:function(){var t=this.info,e=void 0===t?{}:t;102==e.subCode||0==e.subCode&&!this.query.group_id&&v(e.groupInfo)&&e.userInfo&&1==e.userInfo.canCreateGroup?this.restrictLabelCreate?((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)):e.activityInfo&&e.activityInfo.showContent&&e.activityInfo.showContent.isMasterTask?((0,p.addPtagExposure)(64),this.reportExpo(f.CREATE_GROUP_EXPO)):((0,p.addPtagExposure)(1),this.reportExpo(f.CREATE_GROUP_EXPO)):0==e.subCode&&e.userInfo&&1==e.userInfo.canCreateGroup&&this.isWantToCreateGroup?this.restrictLabelCreate?((0,p.addPtagExposure)(54),this.reportExpo(f.NO_USERLABEL_CREATE_EXPO)):e.activityInfo&&e.activityInfo.showContent&&e.activityInfo.showContent.isMasterTask?((0,p.addPtagExposure)(64),this.reportExpo(f.CREATE_GROUP_EXPO)):((0,p.addPtagExposure)(1),this.reportExpo(f.CREATE_GROUP_EXPO)):0==e.subCode&&!v(e.groupInfo)&&2==e.groupInfo.groupType&&!this.restrictGusterToMasterFlag&&!this.restrictLabelCreate&&e.userInfo&&1==e.userInfo.canCreateGroup||0==e.subCode&&v(e.groupInfo)&&e.basicGroupInfo&&1!==e.basicGroupInfo.groupStatus?((0,p.addPtagExposure)(13),this.reportExpo(f.MEMBER_TO_MASTER_EXPO)):0!=e.subCode||v(e.groupInfo)||1!=e.groupInfo.groupType||1===e.groupInfo.groupStatus||this.restrictLabelCreate||!e.userInfo||1!=e.userInfo.canCreateGroup||((0,p.addPtagExposure)(8),this.reportExpo(f.SECOND_CREATE_EXPO))},joinGroup:function(t){var e=this;console.log("参团---");var o=t.detail,i=o.group_id,s=o.active_id,n=this.getOrderId;this.superFissionJoinGroup({group_id:i,active_id:s}).then(function(){if(0==e.joinResult.subCode){(0,p.addPtagExposure)(42);var t="";e.joinResult.data&&e.joinResult.data.commodityInfoList&&e.joinResult.data.commodityInfoList.length>0?t="product":e.joinResult.data&&e.joinResult.data.prizeInfoList&&e.joinResult.data.prizeInfoList.length>0&&(t="coupon"),e.reportExpo(f.JION_SUCCESS_CURTAIN_EXPO,{content_type:t}),3===e.info.activityInfo.activeType?(d.show({icon:"none",content:"谢谢您的帮忙\n去逛逛其他真香好货吧",page:e}),setTimeout(function(){e.info.activityInfo.showContent.usePrizeButtonUrl&&(0,u.goto)(e.info.activityInfo.showContent.usePrizeButtonUrl)},1500),e.endFissionCycle(1500)):5===e.info.activityInfo.activeType?e.joinResult.data&&e.joinResult.data.prizeInfoList&&e.joinResult.data.prizeInfoList.length>0?e.showTaskSuccess=!0:d.show({icon:"none",content:"助力成功，但奖品已抢光，明天再来吧",page:e}):e.showTaskSuccess=!0}else e.joinResult.subCode&&E[e.joinResult.subCode]?(d.show({icon:E[e.joinResult.subCode].icon,content:E[e.joinResult.subCode].content,page:e}),e.reportExpo(f.JOIN_GROUP_FAIL_TOAST_EXPO,{content_type:e.joinResult.subCode}),e.endFissionCycle(1500)):1061==e.joinResult.subCode?(d.show({icon:"",content:e.getLimitAreaText.guestText,page:e}),e.reportExpo(f.JOIN_GROUP_FAIL_TOAST_EXPO,{content_type:e.joinResult.subCode}),e.endFissionCycle(1500)):(d.show({icon:"none",content:e.joinResult.message||"活动太火爆了，稍后再试试",page:e}),e.reportExpo(f.JOIN_GROUP_FAIL_TOAST_EXPO,{content_type:-1}),e.endFissionCycle(1500));e.getSuperFissionInfo({active_id:s,group_id:i,order_id:n})})},catchEndDoTask:function(){this.endFissionCycle(1500)},toCreateGroup:function(t){this.beforeCreateGroup(t)},onShareAppMessage:function(t){var e=this.active_id,i=this.info,s=void 0===i?{}:i,n="";try{n=this.list.venue_url||this.query.venue_url||""}catch(t){}var r="";"button"===t.from&&(t.target.dataset.groupid&&(r=t.target.dataset.groupid),71==t.target.dataset.addRd&&((0,p.addPtag)(71),this.reportClick(f.MEMBER_INVITATION,{click_pos:"curtain"})),15==t.target.dataset.addRd&&((0,p.addPtag)(15),this.reportClick(f.MEMBER_INVITATION,{click_pos:"home"})),6==t.target.dataset.addRd&&((0,p.addPtag)(6),this.reportClick(f.MATER_INVITATION)),49==t.target.dataset.addRd&&(0,p.addPtag)(49));var a={title:"",path:"",imageUrl:""};e&&(a.path+="?active_id="+e+"&ref=share",r&&(a.path+="&group_id="+r),n&&(a.path+="&venue_url="+n));try{var u=s.activityInfo.shareInfo,d=u.shareTitle,c=u.sharePic;d&&(a.title=d),c&&(a.imageUrl=c)}catch(t){}if("button"===t.from)if(t.target.dataset.noUnifyMerge){var g="";e&&(g+="?active_id="+e+"&ref=share",r&&(g+="&group_id="+r)),t.target.dataset.configParams&&(g+="&"+t.target.dataset.configParams),t.target.dataset.isNeedEncode&&(g=encodeURIComponent(g)),t.ShareConfig.path+=g,t.ShareConfig=o({},t.ShareConfig,{title:a.title,imageUrl:a.imageUrl})}else t.ShareConfig=(0,l.mergeShareConfig)(t.ShareConfig,a);else-1!==t.ShareConfig.path.indexOf("nomerge=true")?t.ShareConfig=o({},t.ShareConfig,{title:a.title,imageUrl:a.imageUrl}):t.ShareConfig=(0,l.mergeShareConfig)(t.ShareConfig,a)},refresh:function(){var t=this.info,e=(t||{}).groupInfo||{},o=e.waitGroupNum,i=e.groupStatus;if(this.refreshNum<8&&1==i&&(this.timeLeft<=0||o<=0)){var s=t||{},n=s.activityInfo,r=s.groupInfo,a=n&&n.activeId||"",u=r&&r.groupId||"",d=this.getOrderId;this.refreshNum+=1,this.getSuperFissionInfo({active_id:a,group_id:u,order_id:d})}},onShow:function(){var t=this,e=this.info,o=void 0===e?{}:e,i=this.isBackFromSetting,s=this.query||{},n=s.ref,r=s.group_id,a=void 0===r?"":r;i&&(this.isBackFromSetting=!1,this.getCurrentLocation().then(function(e){"my"!=n&&a&&o&&o.activityInfo&&o.activityInfo.showContent&&(o.activityInfo.showContent.isGuestAutoAssist?o.activityInfo.showContent.guestAutoAssistTaskDuration?t.setData({showGuestScanTask:!0}):t.joinGroup({detail:{group_id:a,active_id:t.active_id}}):t.initToShowDoTaskModal())}).catch(function(t){}))},goTo:function(t){var e={},o=t&&t.currentTarget.dataset||{},i=o.clicktype,s=o.activeid,n=void 0===s?"":s,r=o.groupid,a=void 0===r?"":r,d=o.activetype,c=void 0===d?"":d;t&&t.target.dataset.rd&&(e.rd=t.target.dataset.rd,(0,p.addPtag)(18)),n&&a&&(e.active_id=n,e.group_id=a),c&&(e.activeType=c),t&&t.target.dataset.ptag&&(0,p.addPtag)(t.target.dataset.ptag),"mygroup"==i?this.reportClick(f.GROUP_HISTORY):"nolabeljoin"==i?this.reportClick(f.NO_USERLABEL_JION_BTN):"memberclickuse"==i?this.reportClick(f.MEMBER_TO_USE):"nolabelcreate"==i?this.reportClick(f.NO_USERLABEL_CREATE_BTN):"masterclickuse"==i&&this.reportClick(f.MASTER_TO_USE),t&&t.target.dataset.path&&(0,u.goto)(t.target.dataset.path,e)},gotoUseCoupon:function(t){var e=(this.taskInfo||{}).jumpUrl,o=void 0===e?"":e;this.reportClick(f.JION_GROUP_COUPON_USE),o?(0,u.goto)(o):(this.showTaskSuccess=!1,this.endFissionCycle())},showToast:function(t){t&&d.show({icon:d.ICON.WARNING,content:t.detail&&t.detail.msg?t.detail.msg:"哎呀，错了，稍后再试吧~",page:this})},showWarnningModal:function(t){if(1==t.target.dataset.close&&((0,p.addPtag)(47),this.reportClick(f.LESS_POOL_CLOSE)),t.target.dataset.switch==t.currentTarget.dataset.switch){var e=1==t.target.dataset.switch;this.showWarnning=e,this.endFissionCycle()}},showDoTaskModal:function(t){if(t.detail.switch){var e=1==t.detail.switch;this.showDoTask=e}else if(t.target.dataset.switch==t.currentTarget.dataset.switch){var o=1==t.target.dataset.switch;t.target.dataset.switch&&((0,p.addPtag)(36),this.reportClick(f.JION_CURTAIN_CLOSE)),this.showDoTask=o,t.target.dataset.close&&this.endFissionCycle()}},showAgainTaskModal:(0,b.throttle)(function(t){if(t.target.dataset.fail&&this.endFissionCycle(),t.detail.switch){var e=1==t.detail.switch;this.showAgainTask=e}else if(2==t.target.dataset.close?((0,p.addPtag)(40),this.reportClick(f.TASK_FAILED_CLOSE,{user_type:"member"})):1==t.target.dataset.close&&(0,p.addPtag)(39),t.target.dataset.switch==t.currentTarget.dataset.switch){var o=1==t.target.dataset.switch;this.showAgainTask=o}},1e3),showBrowserAgainModal:(0,b.throttle)(function(t){t.target.dataset.fail&&this.endFissionCycle(),2==t.target.dataset.close?((0,p.addPtag)(69),this.reportClick(f.TASK_FAILED_CLOSE,{user_type:"master"})):1==t.target.dataset.close&&(0,p.addPtag)(68);var e=1==t.detail.switch||1==t.target.dataset.switch;this.showCreateAgainModal=e},1e3),showTaskSuccessModal:function(t){if(1==t.target.dataset.task&&((0,p.addPtag)(44),this.reportClick(f.JION_SUCCESS_CURTAIN_CLOSE),this.endFissionCycle()),t.detail.switch){var e=1==t.detail.switch;this.showTaskSuccess=e}else if(t.target.dataset.switch==t.currentTarget.dataset.switch){var o=1==t.target.dataset.switch;this.showTaskSuccess=o}},handlePrizeModal:function(t){var e=t.currentTarget.dataset,o=e.state,i=e.rd;this.setData({showPrizeListModal:o}),i&&((0,p.addPtag)(i),"73"==i?this.reportClick(f.PRIZE_VALUE_CLOSE):"72"==i&&this.reportClick(f.PRIZE_VALUE))},toShowTaskSuccessModal:function(t){var e=1==t.detail.switch||1==t.target.dataset.switch;this.showTaskSuccess=e},showRule:function(t){if(t.target.dataset.switch==t.currentTarget.dataset.switch){var e=1==t.target.dataset.switch;e&&((0,p.addPtag)(17),this.reportClick(f.ACTIVITY_RULE)),this.ruleShow=e}},wantToCreateGroup:function(t){this.isWantToCreateGroup=!0;var e=this.info,o=void 0===e?{}:e;o&&o.activityInfo&&o.activityInfo.lbsSwitch&&this.getCurrentLocation(),this.toReportBtnPtag(),t&&t.currentTarget.dataset&&t.currentTarget.dataset.rd&&((0,p.addPtag)(t.currentTarget.dataset.rd),"14"==t.currentTarget.dataset.rd?this.reportClick(f.MEMBER_TO_MASTER_CREATE,{click_pos:"home"}):"9"==t.currentTarget.dataset.rd&&this.reportClick(f.SECOND_CREATE))},catchScroll:function(t){},goToBindPin:function(){var t=getCurrentPages(),o=t[t.length-1],i=o.route,s=o.options;"object"==(void 0===s?"undefined":e(s))&&s&&(i=(i=h.setUrlParamByObject(i,s)).replace(/(https?:)?\/\//,"/")),this.$xgoto(["/pages/my_pages/accountv2/index",""],{returnUrl:encodeURIComponent(i)},"redirectTo")},getSuperFissionInfo:function(t){var e=this,i=t.active_id,n=void 0===i?"":i,r=t.group_id,a=void 0===r?"":r,u=t.order_id,d=void 0===u?"":u;n||(n=this.active_id);var c=this.list||{},p=c.pd_miniapp_id,f=void 0===p?"":p,g=c.pd_vender_id,h=void 0===g?"":g,l=c.pd_project_id,I=void 0===l?"":l,b=c.pd_task_id,m=void 0===b?"":b,v="";try{v=this.list.venue_url||this.query.venue_url||"",v=decodeURIComponent(v)}catch(t){}var T={floorId:this.data.list.floorId,name:this.data.list.name,status:0,message:""},_={activeId:n,groupId:a,orderNo:d,pdMiniappId:f,pdVenderId:h,pdProjectId:I,pdTaskId:m,venueUrl:v};return(0,C.draCustomInitReport)({opId:62}),(0,s.serviceMainPage)(_).then(function(t){if(0===(t=R(t)).code){var i=t.data||{};i.subCode=t.subCode,e.info=i,e.isFirstInit+=1,e.initRdAndExpo(i),e.updateTimeLeft(),e.toReportBtnPtag();var s=(e.info||{}).activityInfo,r=(void 0===s?{}:s).showContent,u=void 0===r?{}:r;e.createGroupInfo={page_id:e.pageId,group_id:a,active_id:n,is_task:u.isMasterTask,jumpUrl:u.createTaskButtonUrl,duration:u.browseCreateTaskDuration},a&&(e.taskInfo={page_id:e.pageId,group_id:a,active_id:n,is_task:u.isHelpTask,jumpUrl:u.joinButtonUrl,duration:u.browseTaskDuration||u.guestAutoAssistTaskDuration}),e.triggerEvent("componentevent",T)}else e.triggerEvent("componentevent",o({},T,{status:1,message:"接口code异常"+t.code+"_"+t.subCode}));e.mainPageDraLog(_,t)}).catch(function(t){e.triggerEvent("componentevent",o({},T,{status:1,message:"catch异常"+t.message})),e.mainPageDraLog(_,t)})},initRdAndExpo:function(t){t.activityInfo&&t.activityInfo.pageTag&&(0,p.init)(t.activityInfo.pageTag),t&&0==t.subCode&&t.groupInfo&&3==t.groupInfo.groupStatus&&(1==t.groupInfo.groupType?((0,p.addPtagExposure)(7),this.reportExpo(f.MASTER_WIN_AWARD_EXPO)):2==t.groupInfo.groupType&&((0,p.addPtagExposure)(16),this.reportExpo(f.MEMBER_WIN_AWARD_EXPO)),(0,p.addPtagExposure)(50))},mainPageDraLog:function(t,e){try{e&&e.data&&0===e.code&&0===e.subCode?e.data.basicGroupInfo&&4===e.data.basicGroupInfo.groupStatus?(0,C.draCustomErrorReport)({opId:62,code:e.code,subCode:e.subCode,message:"自定义异常: 裂变发奖失败 "+(0,l.convertToString)(this.query)+" "+(0,l.convertToString)(t)+" "+(0,l.convertToString)(e)}):0===e.data.prizeEnough&&1===e.data.prizeRemain?(0,C.draCustomErrorReport)({opId:63,message:"自定义异常: 裂变奖池不足提醒 "+(0,l.convertToString)(this.query)+" "+(0,l.convertToString)(t)+" "+(0,l.convertToString)(e)}):0===e.data.prizeRemain&&(0,C.draCustomErrorReport)({opId:64,message:"自定义异常: 裂变奖池为空 "+(0,l.convertToString)(this.query)+" "+(0,l.convertToString)(t)+" "+(0,l.convertToString)(e)}):(0,C.draCustomErrorReport)({opId:62,code:e.code||0,subCode:e.subCode||0,message:"自定义异常: 裂变直出接口其他异常 "+(0,l.convertToString)(this.query)+" "+(0,l.convertToString)(t)+" "+(0,l.convertToString)(e)})}catch(t){}},superFissionJoinGroup:function(t,e){var o=this,i=this.list||{},n=i.pd_miniapp_id,r=void 0===n?"":n,a=i.pd_vender_id,u=void 0===a?"":a,d=i.pd_project_id,c=void 0===d?"":d,p=i.pd_task_id,f=void 0===p?"":p,g=t.active_id,h=void 0===g?"":g,l=t.group_id,I={activeId:h,groupId:void 0===l?"":l,pdMiniappId:r,pdVenderId:u,pdProjectId:c,pdTaskId:f};return(0,s.serviceJoinGroup)(I).then(function(t){0===(t=R(t)).code&&(o.joinResult=t||{})}).catch(function(t){})},beforeCreateGroup:function(t){if(this.info&&0===this.info.prizeEnough&&1===this.info.prizeRemain)return this.showWarnning=!0,this.showTaskSuccess=!1,(0,p.addPtagExposure)(45),void this.reportExpo(f.LESS_POOL_EXPO);this.createGroup(t)},createGroup:function(t){var e=this;1==t.target.dataset.continue&&((0,p.addPtag)(46),this.reportClick(f.LESS_POOL_CREATE_GROUP)),this.showWarnning=!1,this.showTaskSuccess=!1;var o=this.list||{},i=o.pd_miniapp_id,n=void 0===i?"":i,r=o.pd_vender_id,a=void 0===r?"":r,u=o.pd_project_id,c=void 0===u?"":u,g=o.pd_task_id,h=void 0===g?"":g,l={activeId:this.active_id,orderNo:this.getOrderId,pdMiniappId:n,pdVenderId:a,pdProjectId:c,pdTaskId:h};return(0,s.serviceOpenGroup)(l).then(function(t){if(0===(t=R(t)).code){if(102===t.subCode)return e.goToBindPin();var o="",i="",s="";0==t.subCode&&t.data?(o=t.data.activeId,i=t.data.groupId,s=e.getOrderId,(0,p.addPtagExposure)(70),e.reportExpo(f.CREATE_GROUP_SUCCESS_TOAST_EXPO),d.show({icon:"none",content:"开团成功，去邀请好友参团吧",duration:1500,page:e})):e.reportExpo(f.CREATE_GROUP_FAIL_TOAST_EXPO,{content_type:t.subCode||""}),e.joinResult={},e.createResult=t||{},e.group_id=i,e.createResult&&0==e.createResult.subCode?e.endFissionCycle(1500,i):e.createResult&&e.createResult.subCode&&E[e.createResult.subCode]?(d.show({icon:E[e.createResult.subCode].icon,content:E[e.createResult.subCode].content,page:e}),e.endFissionCycle(1500)):e.createResult&&1061==e.createResult.subCode?(d.show({icon:"",content:e.getLimitAreaText.masterText,page:e}),e.endFissionCycle(1500)):(d.show({icon:"none",content:e.createResult.message||"活动太火爆了，稍后再试试",page:e}),e.endFissionCycle(1500)),o?e.getSuperFissionInfo({active_id:o,group_id:i,order_id:s}).then(function(){e.isWantToCreateGroup=!1}).catch(function(){e.isWantToCreateGroup=!1}):e.isWantToCreateGroup=!1}}).catch(function(t){})},clickCreateGroup:function(){this.doSubscribe(1)},clickJoinGroup:function(){3!==this.info.activityInfo.activeType&&this.doSubscribe(2)},doSubscribe:function(t){var e=this;if(wx.canIUse("requestSubscribeMessage")&&1==this.subscribe){var o=[];o=1==t?["u5EsGbhhCN9R0m19J47deJpp2Zxk5BHPplJpWHWTYSE","u6RufkgWWVH3R3pNWB_ahueSFk-QI4CLkIHAobvC1D0","lgeTh0Xud4lUPzgFZCVi-52sBWTgmYWYZeM5ZL7lNe8"]:["u6RufkgWWVH3R3pNWB_ahueSFk-QI4CLkIHAobvC1D0","lgeTh0Xud4lUPzgFZCVi-52sBWTgmYWYZeM5ZL7lNe8"],this.getNoticeSetting(o).then(function(t){var e=t.status,i=t.templateIdsAllInSetting;if("closed"==e)return Promise.resolve({status:e,hasAccept:!1,templateIdsAllInSetting:i});var s={};return new Promise(function(t){i||c.delayShow({tplCount:o.length,title:"订阅活动进度及结果提醒"}),wx.requestSubscribeMessage({tmplIds:o,success:function(t){s.errMsg="requestSubscribeMessage:ok",o.forEach(function(e){t&&t[e]&&(s[e]=t[e],"accept"==t[e]&&(s.hasAccept=!0))})},fail:function(t){s.errCode=t&&t.errCode},complete:function(){i||c.hide(),20004==s.errCode&&t({status:"closed",hasAccept:!1,templateIdsAllInSetting:i}),t({status:e,hasAccept:s.hasAccept,templateIdsAllInSetting:i})}})})}).then(function(t){var o=t.status,i=t.hasAccept,s=t.templateIdsAllInSetting;"hasReject"==o||"closed"==o?wx.showModal({title:"设置失败",content:"您已关闭活动信息提醒模板授权，请去“设置-订阅消息”中打开开关",confirmText:"去设置",confirmColor:"#F2140C",success:function(t){t.confirm&&wx.openSetting({})}}):i&&!s&&d.show({icon:d.ICON.SUCCESS,content:"提醒设置成功，请留意微信服务通知",page:e})})}},getNoticeSetting:function(t){return new Promise(function(e){var o="",i=!1;wx.getSetting({withSubscriptions:!0,success:function(e){if(e&&e.subscriptionsSetting)if(!1===e.subscriptionsSetting.mainSwitch)i=!0,o="closed";else if(e.subscriptionsSetting.itemSettings){var s=t.filter(function(t){return"reject"===e.subscriptionsSetting.itemSettings[t]});i=t.every(function(t){return!!e.subscriptionsSetting.itemSettings[t]}),o=s.length===t.length?"closed":s.length>0?"hasReject":"subscribed"}},complete:function(){e({status:o,templateIdsAllInSetting:i})}})})},switchSubscribe:function(t){t&&t.target.dataset.iswrap||(1==this.subscribe?(this.subscribe=2,(0,p.addPtag)(19),this.reportClick(f.CANCEL_SUBSCRIBE)):(this.subscribe=1,(0,p.addPtag)(20)))},groupCountDown:function(){var t=this,e=function(){if(!v(t.info))if(t.info.groupInfo&&1==t.info.groupInfo.groupStatus&&Number(t.info.groupInfo.timeLeft)>0)if(null===t.timeLeft){var e=Number(t.info.groupInfo.timeLeft);isNaN(e)&&(e=0),t.timeLeft=e}else t.timeLeft>0?t.timeLeft--:t.timeLeft=null;else t.timeLeft=null;t.refresh()};e(),setInterval(e,1e3)},gotoGoodsDetail:function(t){var e=t.currentTarget.dataset.sku;this.reportClick(f.JION_GROUP_PRODUCT_QUERY,{skuid:e}),this.$goto("/pages/item/detail/detail",{sku:e})},initDialogStyle:function(){var t=function(t){return"background: url("+t+") no-repeat;background-size: 100% 100%;border: none;"},e=this.list||{},o=e.guestTaskBg,i=void 0===o?"":o,s=e.guestTaskUnfinishedBg,n=void 0===s?"":s,r=e.guestJoinSuccessBg,a=void 0===r?"":r,u=e.masterTaskUnfinishedBg,d=void 0===u?"":u,c=e.rewardInsufficientBg,p=void 0===c?"":c,f=e.portraitColor,g=void 0===f?"":f,h=i?t(i):"",l=n?t(n):"",I=a?t(a):"",b=d?t(d):"",m=p?t(p):"";this.dialogStyle={guestTaskBg:i,guestTaskUnfinishedBg:n,guestJoinSuccessBg:a,masterTaskUnfinishedBg:d,rewardInsufficientBg:p,portraitColor:g,guestTaskBgStyle:h,guestTaskUnfinishedBgStyle:l,guestJoinSuccessBgStyle:I,masterTaskUnfinishedBgStyle:b,rewardInsufficientBgStyle:m}},endFissionCycle:function(t,e){var o=this;if(!this.isEndFissionEmited){this.isEndFissionEmited=!0;var i=this.info,s=((void 0===i?{}:i)||{}).basicGroupInfo,n=void 0===s?{}:s,r=e||this.group_id||this.query.group_id||n&&n.groupId||"";setTimeout(function(){o.triggerEvent("onEndFissionCycle",{group_id:r}),T.event.emit("market:component:endFissionCycle",{activeId:o.data.list.active_id,groupId:r})},t||10)}},updateTimeLeft:function(){!v(this.info)&&this.info.groupInfo&&1==this.info.groupInfo.groupStatus&&Number(this.info.groupInfo.timeLeft)>0&&(this.timeLeft=Number(this.info.groupInfo.timeLeft))},showGuestErrorMsg:function(t){var e=t.icon,o=void 0===e?"":e,i=t.subCode,s=void 0===i?"":i,n=t.content,r=void 0===n?"活动太火爆了":n;if(console.log("showGuestErrorMsg"),this.reportExpo(f.JOIN_GROUP_FAIL_TOAST_EXPO,{content_type:s}),this.info&&this.info.activityInfo&&3===this.info.activityInfo.activeType)this.ddfErrorDialog={show:!0,content:r};else{var a={1017:"好友助力已达上限",1023:"参团次数已达上限",1024:"参团次数已达上限",1025:"您已经为Ta助力过啦",1026:"您已经为Ta助力过啦",hasAssistant:"您已经为Ta助力过啦",isEnding:"活动已结束"};if(this.info&&this.info.activityInfo&&5===this.info.activityInfo.activeType&&a[s]){var u="jdc_suf_guest_"+s+(this.info.groupInfo?this.info.groupInfo.groupId:"groupId");(0,m.getSync)(u)?this.endFissionCycle(1500):(this.setData({showToastModal:!0,toastModalCont:a[s]}),(0,m.getSync)(u,!0))}else d.show({icon:o,content:r,page:this}),this.endFissionCycle(1500)}},clickDdfErrorDialog:function(t){"1"==t.currentTarget.dataset.type&&this.info.activityInfo&&this.info.activityInfo.ddfInfo&&this.info.activityInfo.ddfInfo.ddfJoinErrToastBtnLink&&(0,u.goto)(this.info.activityInfo.ddfInfo.ddfJoinErrToastBtnLink),this.ddfErrorDialog={show:!1,content:""},this.endFissionCycle(100)},clickGetLocation:function(t){this.isBackFromSetting=!0,wx.openSetting({})},onOpenRule:function(t){var e=(t||{}).totalPrize,o=void 0===e?"":e;this.ruleInfo=this.ruleInfo.replace(/{total[-|_]prize}/g,o),this.ruleShow=!0},reportClick:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments[1];(0,g.ZwReportClick)({pageId:f.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:t,eparam:o({},e,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})},reportExpo:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments[1];(0,g.ZwReportExpo)({pageId:f.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:t,eparam:o({},e,{activityid:this.data.list.active_id,floorid:this.data.list.floorId,id:this.data.pageId})})},closeScanTaskTip:function(){this.setData({showGuestScanTask:!1})},handleMasterDialog:function(t){var e=this.info,o=void 0===e?{}:e;if(!t&&o&&o.activityInfo&&5==o.activityInfo.activeType){if(o.groupInfo&&3==o.groupInfo.groupStatus&&!(0,m.getSync)("jdc_suf_master_success"+o.groupInfo.groupId))return this.setData({masterSuccessShow:!0,isMasterType:"true"}),void(0,m.setSync)("jdc_suf_master_success"+o.groupInfo.groupId,!0);if(o.groupInfo&&1==o.groupInfo.groupType&&[2].indexOf(o.groupInfo.groupStatus)>=0&&o.userInfo&&1==o.userInfo.canCreateGroup&&(!o.userInfo.existMasterGroupIng||3===o.activityInfo.activeType)&&!this.data.restrictMasterCreateAgain&&!(0,m.getSync)("jdc_suf_master_isEnding"+o.groupInfo.groupId))return this.setData({showToastModal:!0,isMasterType:"isEnding"}),void(0,m.setSync)("jdc_suf_master_isEnding"+o.groupInfo.groupId,!0);if(o.groupInfo&&1==o.groupInfo.groupType&&1==o.groupInfo.groupStatus&&1==o.groupInfo.waitGroupNum&&!(0,m.getSync)("jdc_suf_master_isLastOne"+o.groupInfo.groupId))return this.setData({showToastModal:!0,isMasterType:"isLastOne"}),void(0,m.setSync)("jdc_suf_master_isLastOne"+o.groupInfo.groupId,!0);this.endFissionCycle()}else this.endFissionCycle()},handleCloseMasterSuccess:function(){this.setData({masterSuccessShow:!1}),this.endFissionCycle()},handleTMClose:function(){this.setData({showToastModal:!1}),this.endFissionCycle()}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/jdc-superfission.js");