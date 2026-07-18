var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/00a6',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/0506',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/06c4',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/0842',{"component":true,"usingComponents":{"ejdi":"./2d96","daca":"./5aea","fadb":"./4805","gefc":"./9d3e","aaee":"./bf27"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/0ea1',{"component":true,"usingComponents":{"dfec":"./14a3"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/14a3',{"component":true,"usingComponents":{"aebi":"./2d7d","gfdd":"./77d2","ceic":"./0506","behg":"./d018"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/1d18',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/20cf',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2635',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/29c5',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2bb2',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2d7d',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/2d96',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","geib":"./00a6"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/45e8',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/4805',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/52bf',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/548a',{"component":true,"usingComponents":{"gadc":"./5bd2","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/582d',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/5aea',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","geib":"./00a6"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/5bd2',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/5f2e',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/6011',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/61b3',{"component":true,"usingComponents":{"jafa":"./0842","fafi":"./bbc6","iidg":"./d5ef","edfa":"./6011","fgbf":"./582d","gbia":"./52bf","ehdb":"./e023","bbaf":"./8444","bjaj":"./c89f","bdjf":"./c501","cfib":"./d424","efed":"./c82d","ddjh":"./8ec3","dadd":"./ea36","cbde":"./8a2e"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/77d2',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/8444',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/8a2e',{"component":true,"usingComponents":{"gadc":"./5bd2","aebi":"./2d7d","ejff":"./0506","gfdd":"./77d2"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/8ec3',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ceic":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/9b1b',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/9d3e',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","geib":"./00a6"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/9e66',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/a1f2',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/a365',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/abfd',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/alita',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/bbc6',{"component":true,"usingComponents":{"ejff":"./0506","aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/bf27',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","gfdd":"./77d2"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c501',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c670',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c82d',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/c89f',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/d018',{"component":true,"usingComponents":{"aebi":"./2d7d"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/d424',{"component":true,"usingComponents":{"cjcb":"./2bb2","bacb":"./20cf","dafe":"./2635","adcf":"./c670","eefa":"./45e8","cida":"./06c4","agea":"./29c5","bgdf":"./a365","acig":"./e789","fbbf":"./9e66","ijdc":"./a1f2","aaeh":"./e2f8","bjic":"./abfd","aeef":"./5f2e","eebi":"./9b1b","fcif":"./f7b8"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/d5ef',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/e023',{"component":true,"usingComponents":{"agde":"./548a","aebi":"./2d7d","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/e2f8',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a","ejff":"./0506"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/e789',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/ea36',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/f7b8',{"component":true,"usingComponents":{"aebi":"./2d7d","agde":"./548a"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/index',{"navigationBarTitleText":"频道组空壳页面","usingComponents":{"bbce":"./61b3"}});__wxCodeSpace__.addComponentStaticConfig('asyncPackages/standardLanding/prefetcher',{"navigationBarTitleText":"空壳页面","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/06c4",["asyncPackages/standardLanding/8fea"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/0e8d",["asyncPackages/standardLanding/7fa4"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/25cf",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/29c5",["asyncPackages/standardLanding/d3a8"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/2bb2",["asyncPackages/standardLanding/6497"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/45e8",["asyncPackages/standardLanding/25cf"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/6497",["asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/544b","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/a7a9","asyncPackages/standardLanding/f993"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/7461",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/8fea",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/a365",["asyncPackages/standardLanding/7461"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/aa0d",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9","asyncPackages/standardLanding/9b0f"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/bbc6",["asyncPackages/standardLanding/0e8d","asyncPackages/standardLanding/7fa4","asyncPackages/standardLanding/ef63"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/c501",["asyncPackages/standardLanding/173c"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/d3a8",["asyncPackages/standardLanding/027c","asyncPackages/standardLanding/15b4","asyncPackages/standardLanding/1c93","asyncPackages/standardLanding/597c","asyncPackages/standardLanding/59e9"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/e789",["asyncPackages/standardLanding/aa0d"]);__wxCodeSpace__.addTemplateDependencies("asyncPackages/standardLanding/ef63",["asyncPackages/standardLanding/7fa4"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43 || [];
function gz$gwx43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_1)return __WXML_GLOBAL__.ops_cached.$gwx43_1
__WXML_GLOBAL__.ops_cached.$gwx43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomStickersRow'])
Z([[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']])
Z([3,'selling-points-sticker'])
Z([1,true])
Z([[2,'||'],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']],[1,'']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[7],[3,'stickerStyle']]])
Z([[2,'||'],[[7],[3,'confObj']],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]]])
Z([[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']])
Z([3,'promotion-advance-notice-bg'])
Z(z[3])
Z([3,'https://p0.meituan.net/groceryimages/74042d018a9bc354bc3a1bd3321187204670.png'])
Z([[8],'isAuto',[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_1);return __WXML_GLOBAL__.ops_cached.$gwx43_1
}
function gz$gwx43_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_2)return __WXML_GLOBAL__.ops_cached.$gwx43_2
__WXML_GLOBAL__.ops_cached.$gwx43_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sudoku'])
Z([[9],[[10],[[7],[3,'background']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'img'])
Z([3,'prizes'])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'prize']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'prize']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[10],[[7],[3,'btn']]],[[8],'id',[[7],[3,'id']]]])
Z(z[2])
Z([[7],[3,'prizeItems']])
Z(z[7])
Z([3,'index'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'prizeItem'])
Z(z[11])
Z([[7],[3,'content']])
Z(z[9])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_2);return __WXML_GLOBAL__.ops_cached.$gwx43_2
}
function gz$gwx43_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_3)return __WXML_GLOBAL__.ops_cached.$gwx43_3
__WXML_GLOBAL__.ops_cached.$gwx43_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'baseImage'])
Z([3,'onSkuImgLoad'])
Z([3,'base-image'])
Z([1,true])
Z([1,false])
Z([[2,'||'],[[7],[3,'baseImageUrl']],[1,'']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[2,'?:'],[[7],[3,'positionStyle']],[[2,'+'],[[2,'+'],[1,'position: '],[[7],[3,'positionStyle']]],[1,';']],[1,'']]],[[7],[3,'otherStyle']]])
Z([[7],[3,'styleStr']])
Z([[2,'||'],[[7],[3,'confObj']],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_3);return __WXML_GLOBAL__.ops_cached.$gwx43_3
}
function gz$gwx43_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_4)return __WXML_GLOBAL__.ops_cached.$gwx43_4
__WXML_GLOBAL__.ops_cached.$gwx43_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dropItem'])
Z([3,'drop-item-content'])
Z([3,'drop-bg'])
Z([3,'https://p0.meituan.net/groceryimages/9b8f44d2f55c242ff2baaab800b57007991.png'])
Z([3,'drop-content-left'])
Z([[2,'==='],[[7],[3,'platformType']],[1,2]])
Z([[2,'==='],[[7],[3,'reducePriceType']],[1,0]])
Z([[2,'==='],[[7],[3,'reducePriceType']],[1,1]])
Z([[2,'==='],[[7],[3,'reducePriceType']],[1,2]])
Z([[7],[3,'afterTag']])
Z([[7],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_4);return __WXML_GLOBAL__.ops_cached.$gwx43_4
}
function gz$gwx43_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_5)return __WXML_GLOBAL__.ops_cached.$gwx43_5
__WXML_GLOBAL__.ops_cached.$gwx43_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuTitleCol3'])
Z([[6],[[7],[3,'titleIconList']],[3,'length']])
Z([3,'titleIconIndex'])
Z([3,'titleIcon'])
Z([[7],[3,'titleIconList']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'titleIconIndex']],[1,2]])
Z([3,'title-icon'])
Z([3,'max-style'])
Z([3,'heightFix'])
Z([[2,'||'],[[7],[3,'titleIcon']],[1,'']])
Z([3,'vertical-align: -8%; margin-right: 6rpx;'])
Z([[8],'height',[1,'30rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_5);return __WXML_GLOBAL__.ops_cached.$gwx43_5
}
function gz$gwx43_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_6)return __WXML_GLOBAL__.ops_cached.$gwx43_6
__WXML_GLOBAL__.ops_cached.$gwx43_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_6);return __WXML_GLOBAL__.ops_cached.$gwx43_6
}
function gz$gwx43_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_7)return __WXML_GLOBAL__.ops_cached.$gwx43_7
__WXML_GLOBAL__.ops_cached.$gwx43_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuTitleRow'])
Z([3,'row-title'])
Z([[7],[3,'skuTitleStyle']])
Z([[6],[[7],[3,'titleIconList']],[3,'length']])
Z([3,'titleIconIndex'])
Z([3,'titleIcon'])
Z([[7],[3,'titleIconList']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'titleIconIndex']],[1,2]])
Z([3,'row-title-icon'])
Z([3,'row-max-style'])
Z([3,'heightFix'])
Z([[2,'||'],[[7],[3,'titleIcon']],[1,'']])
Z([3,'vertical-align: -8%; margin-right: 6rpx;'])
Z([[8],'height',[1,'28rpx']])
Z([[7],[3,'sellingPointInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_7);return __WXML_GLOBAL__.ops_cached.$gwx43_7
}
function gz$gwx43_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_8)return __WXML_GLOBAL__.ops_cached.$gwx43_8
__WXML_GLOBAL__.ops_cached.$gwx43_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'floatTagsRow'])
Z([3,'float-tags-row-container'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[2,'+'],[[2,'+'],[1,'font-size: '],[[2,'||'],[[7],[3,'fontSizeStyle']],[1,26]]],[1,'rpx;']]],[[2,'+'],[[2,'+'],[1,'line-height: '],[[2,'||'],[[7],[3,'lineHeight']],[1,30]]],[1,'rpx;']]])
Z([3,'float-tags-image'])
Z([1,true])
Z([[2,'||'],[[6],[[7],[3,'floatTagsRow']],[3,'img']],[1,'']])
Z([[8],'isAuto',[1,true]])
Z([[2,'==='],[[6],[[7],[3,'floatTagsRow']],[3,'type']],[1,1]])
Z([3,'ratio-desc'])
Z([[6],[[7],[3,'floatTagsRow']],[3,'tagText']])
Z([[6],[[7],[3,'floatTagsRow']],[3,'extraInfo']])
Z([[2,'==='],[[6],[[7],[3,'floatTagsRow']],[3,'type']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_8);return __WXML_GLOBAL__.ops_cached.$gwx43_8
}
function gz$gwx43_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_9)return __WXML_GLOBAL__.ops_cached.$gwx43_9
__WXML_GLOBAL__.ops_cached.$gwx43_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_9);return __WXML_GLOBAL__.ops_cached.$gwx43_9
}
function gz$gwx43_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_10)return __WXML_GLOBAL__.ops_cached.$gwx43_10
__WXML_GLOBAL__.ops_cached.$gwx43_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([3,'info-top-container'])
Z([[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'style']])
Z([[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuName']],[[2,'!'],[[7],[3,'isRow']]]])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuName']],[[7],[3,'isRow']]])
Z([[10],[[9],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]],[[8],'titleIconList',[[6],[[7],[3,'sku']],[3,'skuTitleInfoList']]]]])
Z([3,'skuTitleRow'])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_10);return __WXML_GLOBAL__.ops_cached.$gwx43_10
}
function gz$gwx43_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_11)return __WXML_GLOBAL__.ops_cached.$gwx43_11
__WXML_GLOBAL__.ops_cached.$gwx43_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_11);return __WXML_GLOBAL__.ops_cached.$gwx43_11
}
function gz$gwx43_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_12)return __WXML_GLOBAL__.ops_cached.$gwx43_12
__WXML_GLOBAL__.ops_cached.$gwx43_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'img'])
Z([[7],[3,'url']])
Z([3,'imageLoad'])
Z([[2,'||'],[[7],[3,'tapEvent']],[1,'noEvent']])
Z([3,'render-image'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z([[9],[[10],[[7],[3,'dataset']]],[[8],'id',[[7],[3,'id']]]])
Z([1,true])
Z([3,'transparent'])
Z(z[1])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[7],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[7],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[8],'width',[[2,'+'],[[2,'||'],[[6],[[7],[3,'size']],[3,'width']],[1,0]],[1,'rpx']]],[[8],'height',[[2,'+'],[[2,'||'],[[6],[[7],[3,'size']],[3,'height']],[1,0]],[1,'rpx']]]])
Z([3,'text'])
Z([3,'view'])
Z([[2,'||'],[[7],[3,'tapEvent']],[1,'noEvent']])
Z([a,[3,'render-view '],[[7],[3,'mode']]])
Z([a,[3,'width:'],[[2,'||'],[[6],[[7],[3,'size']],[3,'width']],[1,0]],[3,'rpx; height:'],[[2,'||'],[[6],[[7],[3,'size']],[3,'height']],[1,0]],[3,'rpx;margin:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'margin']],[1,'']],[3,';padding:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'padding']],[1,'']],[3,';transform: translateX('],z[10][2],z[10][3],z[10][4],[3,'rpx);border-radius:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'borderRadius']],[1,0]],[3,'rpx;background-color:'],[[2,'||'],[[6],[[7],[3,'style']],[3,'backgroundColor']],[1,'transparent']],[3,';']])
Z([[7],[3,'content']])
Z(z[17])
Z([3,'index'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[7],[3,'id']]]])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([3,'countDown'])
Z([[7],[3,'backGroudColor']])
Z([3,'grey-dot'])
Z([3,'grey-num'])
Z([[7],[3,'endTime']])
Z([1,false])
Z([3,'new-custom'])
Z([[7],[3,'textColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_12);return __WXML_GLOBAL__.ops_cached.$gwx43_12
}
function gz$gwx43_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_13)return __WXML_GLOBAL__.ops_cached.$gwx43_13
__WXML_GLOBAL__.ops_cached.$gwx43_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_13);return __WXML_GLOBAL__.ops_cached.$gwx43_13
}
function gz$gwx43_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_14)return __WXML_GLOBAL__.ops_cached.$gwx43_14
__WXML_GLOBAL__.ops_cached.$gwx43_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuTitleRow'])
Z([3,'row-title'])
Z([[7],[3,'skuTitleStyle']])
Z([[6],[[7],[3,'titleIconList']],[3,'length']])
Z([3,'titleIconIndex'])
Z([3,'titleIcon'])
Z([[7],[3,'titleIconList']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'titleIconIndex']],[1,2]])
Z([3,'row-title-icon'])
Z([3,'row-max-style'])
Z([3,'heightFix'])
Z([[2,'||'],[[7],[3,'titleIcon']],[1,'']])
Z([3,'vertical-align: -8%; margin-right: 6rpx;'])
Z([[8],'height',[1,'28rpx']])
Z([[7],[3,'sellingPointInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_14);return __WXML_GLOBAL__.ops_cached.$gwx43_14
}
function gz$gwx43_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_15)return __WXML_GLOBAL__.ops_cached.$gwx43_15
__WXML_GLOBAL__.ops_cached.$gwx43_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_15);return __WXML_GLOBAL__.ops_cached.$gwx43_15
}
function gz$gwx43_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_16)return __WXML_GLOBAL__.ops_cached.$gwx43_16
__WXML_GLOBAL__.ops_cached.$gwx43_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]],[[8],'titleIconList',[[6],[[7],[3,'sku']],[3,'skuTitleInfoList']]]]])
Z([3,'skuTitleRow'])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_16);return __WXML_GLOBAL__.ops_cached.$gwx43_16
}
function gz$gwx43_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_17)return __WXML_GLOBAL__.ops_cached.$gwx43_17
__WXML_GLOBAL__.ops_cached.$gwx43_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuCard'])
Z([3,'activeClick'])
Z([3,'sku-card-col3-container'])
Z([[7],[3,'index']])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'cardStyle']],[[6],[[7],[3,'skuStyle']],[3,'card']]])
Z([3,'image-container'])
Z([a,[[6],[[7],[3,'itemStyle']],[3,'imgStyle']],[[6],[[6],[[7],[3,'skuStyle']],[3,'img']],[3,'style']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]])
Z([[10],[[9],[[9],[[9],[[9],[[8],'baseImageUrl',[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[[8],'positionStyle',[1,'absolute']]],[[8],'width',[1,'100%']]],[[8],'height',[1,'100%']]],[[8],'otherStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'baseImage'])
Z([[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]])
Z([[10],[[8],'floatTagsRow',[[6],[[6],[[7],[3,'sku']],[3,'topTagInfo']],[1,0]]]])
Z([3,'floatTagsRow'])
Z([[6],[[7],[3,'sku']],[3,'bottomTagInfo']])
Z([[10],[[9],[[9],[[8],'bottomStickersInfo',[[6],[[7],[3,'sku']],[3,'bottomTagInfo']]],[[8],'confObj',[[8],'isAuto',[1,true]]]],[[8],'stickerStyle',[1,'height: 100%;width:100%;']]]])
Z([3,'bottomStickersRow'])
Z([3,'info-container'])
Z([[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'style']])
Z([[6],[[7],[3,'sku']],[3,'skuName']])
Z([[10],[[9],[[8],'skuTitleStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_top']],[3,'title']]],[[8],'skuTitleText',[[6],[[7],[3,'sku']],[3,'skuName']]]]])
Z([3,'skuTitleCol3'])
Z([[6],[[7],[3,'sku']],[3,'skuPrice']])
Z([[10],[[9],[[9],[[8],'price',[[6],[[6],[[7],[3,'sku']],[3,'skuPrice']],[3,'sellPrice']]],[[8],'sellPriceStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price']]]],[[8],'sellPriceUnitStyle',[[6],[[6],[[6],[[7],[3,'skuStyle']],[3,'info']],[3,'info_bottom']],[3,'price_unit']]]]])
Z([3,'sellPriceCol3'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_17);return __WXML_GLOBAL__.ops_cached.$gwx43_17
}
function gz$gwx43_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_18)return __WXML_GLOBAL__.ops_cached.$gwx43_18
__WXML_GLOBAL__.ops_cached.$gwx43_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'turnTable'])
Z([[9],[[10],[[7],[3,'background']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'img'])
Z([[2,'&&'],[[7],[3,'trunTable']],[[6],[[7],[3,'trunTable']],[3,'size']]])
Z([3,'truntable'])
Z([[7],[3,'id']])
Z([a,[3,'transform: rotate('],[[2,'||'],[[6],[[6],[[7],[3,'turnTableAni']],[[7],[3,'id']]],[3,'rotation']],[1,0]],[3,'deg);']])
Z([[9],[[9],[[10],[[7],[3,'trunTable']]],[[8],'id',[[7],[3,'id']]]],[[8],'position',[[9],[[8],'x',[1,0]],[[8],'y',[1,0]]]]])
Z(z[2])
Z([[7],[3,'prizeItems']])
Z(z[9])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[7],[3,'id']]]])
Z([3,'turnTablePrizeItem'])
Z([[9],[[10],[[7],[3,'btn']]],[[8],'id',[[7],[3,'id']]]])
Z(z[2])
Z([[9],[[10],[[7],[3,'arrow']]],[[8],'id',[[7],[3,'id']]]])
Z(z[2])
Z(z[12])
Z([[7],[3,'content']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_18);return __WXML_GLOBAL__.ops_cached.$gwx43_18
}
function gz$gwx43_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_19)return __WXML_GLOBAL__.ops_cached.$gwx43_19
__WXML_GLOBAL__.ops_cached.$gwx43_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bottomStickersRow'])
Z([[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']])
Z([3,'selling-points-sticker'])
Z([1,true])
Z([[2,'||'],[[6],[[6],[[7],[3,'bottomStickersInfo']],[3,'sticker']],[3,'img']],[1,'']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'z-index: '],[[7],[3,'zIndex']]],[1,';']],[[7],[3,'stickerStyle']]])
Z([[2,'||'],[[7],[3,'confObj']],[[9],[[8],'width',[[7],[3,'width']]],[[8],'height',[[7],[3,'height']]]]])
Z([[6],[[7],[3,'bottomStickersInfo']],[3,'promotionAdvanceNotice']])
Z([3,'promotion-advance-notice-bg'])
Z(z[3])
Z([3,'https://p0.meituan.net/groceryimages/74042d018a9bc354bc3a1bd3321187204670.png'])
Z([[8],'isAuto',[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_19);return __WXML_GLOBAL__.ops_cached.$gwx43_19
}
__WXML_GLOBAL__.ops_set.$gwx43=z;
__WXML_GLOBAL__.ops_init.$gwx43=true;
var nv_require=function(){var nnm={"m_./asyncPackages/standardLanding/59e9.wxml:tools":np_5,"m_./asyncPackages/standardLanding/8a2e.wxml:tools":np_10,"m_./asyncPackages/standardLanding/bf27.wxml:utils":np_18,"p_./asyncPackages/standardLanding/0040.wxs":np_0,"p_./asyncPackages/standardLanding/2139.wxs":np_1,"p_./asyncPackages/standardLanding/31a4.wxs":np_2,"p_./asyncPackages/standardLanding/4d0a.wxs":np_3,"p_./asyncPackages/standardLanding/4d61.wxs":np_4,"p_./asyncPackages/standardLanding/61e8.wxs":np_6,"p_./asyncPackages/standardLanding/7158.wxs":np_7,"p_./asyncPackages/standardLanding/72f9.wxs":np_8,"p_./asyncPackages/standardLanding/7be1.wxs":np_9,"p_./asyncPackages/standardLanding/8f4f.wxs":np_11,"p_./asyncPackages/standardLanding/901f.wxs":np_12,"p_./asyncPackages/standardLanding/9900.wxs":np_13,"p_./asyncPackages/standardLanding/a056.wxs":np_14,"p_./asyncPackages/standardLanding/b207.wxs":np_15,"p_./asyncPackages/standardLanding/bdc1.wxs":np_16,"p_./asyncPackages/standardLanding/beba.wxs":np_17,"p_./asyncPackages/standardLanding/c50e.wxs":np_19,"p_./asyncPackages/standardLanding/c5aa.wxs":np_20,"p_./asyncPackages/standardLanding/d457.wxs":np_21,"p_./asyncPackages/standardLanding/ddc9.wxs":np_22,"p_./asyncPackages/standardLanding/e023.wxs":np_23,"p_./asyncPackages/standardLanding/e0dc.wxs":np_24,"p_./asyncPackages/standardLanding/e293.wxs":np_25,"p_./asyncPackages/standardLanding/f7b8.wxs":np_26,"p_./asyncPackages/standardLanding/f8fd.wxs":np_27,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./asyncPackages/standardLanding/0040.wxs'] = nv_require("p_./asyncPackages/standardLanding/0040.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_e = 3;var nv_t = 9;var nv_r = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(0,nv_r):nv_n)};var nv_n = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(nv_r + 1):"")};var nv_a = function nv_t(nv_n){var nv_a = nv_r(nv_n);return(nv_a.nv_length >= nv_e ? "font-size: 38rpx":"")};var nv_i = function nv_e(nv_r,nv_n){function nv_e(nv_e){var nv_r = nv_getDate(nv_e);var nv_n = nv_r.nv_getFullYear();var nv_a = nv_r.nv_getMonth() + 1 > nv_t ? nv_r.nv_getMonth() + 1:"0" + (nv_r.nv_getMonth() + 1);var nv_i = nv_r.nv_getDate() > nv_t ? nv_r.nv_getDate():"0" + nv_r.nv_getDate();return(nv_n + "." + nv_a + "." + nv_i)};var nv_a = nv_e(nv_r);var nv_i = nv_e(nv_n);var nv_f = nv_e(nv_getDate());if (nv_i === nv_f){return("今天过期")} else {return(nv_a + "~" + nv_i)}};var nv_f = function nv_e(nv_t){var nv_r = nv_t ? nv_t.nv_indexOf("折"):-1;if (nv_r !== -1){return(nv_t.nv_slice(0,nv_r))};return(nv_t)};nv_module.nv_exports = ({"nv_formatDate":nv_i,"nv_fontSizeStr":nv_f,"nv_getCouponPriceStyle":nv_a,"nv_getIntSection":nv_r,"nv_getDecimalSection":nv_n,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/06c4.wxml']={};
f_['./asyncPackages/standardLanding/06c4.wxml']['tool'] =f_['./asyncPackages/standardLanding/31a4.wxs'] || nv_require("p_./asyncPackages/standardLanding/31a4.wxs");
f_['./asyncPackages/standardLanding/06c4.wxml']['tool']();

f_['./asyncPackages/standardLanding/0e8d.wxml']={};
f_['./asyncPackages/standardLanding/0e8d.wxml']['sudoku'] =f_['./asyncPackages/standardLanding/beba.wxs'] || nv_require("p_./asyncPackages/standardLanding/beba.wxs");
f_['./asyncPackages/standardLanding/0e8d.wxml']['sudoku']();

f_['./asyncPackages/standardLanding/14a3.wxml']={};
f_['./asyncPackages/standardLanding/14a3.wxml']['utils'] =f_['./asyncPackages/standardLanding/0040.wxs'] || nv_require("p_./asyncPackages/standardLanding/0040.wxs");
f_['./asyncPackages/standardLanding/14a3.wxml']['utils']();

f_['./asyncPackages/standardLanding/1d18.wxml']={};
f_['./asyncPackages/standardLanding/1d18.wxml']['mtools'] =f_['./asyncPackages/standardLanding/d457.wxs'] || nv_require("p_./asyncPackages/standardLanding/d457.wxs");
f_['./asyncPackages/standardLanding/1d18.wxml']['mtools']();

f_['./asyncPackages/standardLanding/20cf.wxml']={};
f_['./asyncPackages/standardLanding/20cf.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/20cf.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/20cf.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/20cf.wxml']['tools']();
f_['./asyncPackages/standardLanding/20cf.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/20cf.wxml']['cdn']();

f_['./asyncPackages/standardLanding/2139.wxs'] = nv_require("p_./asyncPackages/standardLanding/2139.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_e){var nv_i = [];if (!nv_e){return(nv_i)};nv_e = nv_e.nv_toString();var nv_n = nv_e.nv_indexOf("{");var nv_s = nv_e.nv_indexOf("}");if (nv_n < 0 || nv_s < 0){nv_i.nv_push(nv_e);return(nv_i)};nv_i.nv_push(nv_e.nv_slice(0,nv_n));nv_i.nv_push(nv_e.nv_slice(nv_n + 1,nv_s));nv_i.nv_push(nv_e.nv_slice(nv_s + 1));return(nv_i)};function nv_e(nv_r,nv_e,nv_i){var nv_n = [];if (!nv_r){return(nv_n)};nv_r = nv_r.nv_toString();var nv_s = nv_r.nv_indexOf(nv_e);var nv_t = nv_r.nv_indexOf(nv_i);if (nv_s === 0 && nv_t < 0){nv_n.nv_push(nv_r.nv_slice(0,nv_s));nv_n.nv_push(nv_r.nv_slice(nv_s + 2));return(nv_n)} else if (nv_s < 0 || nv_t < 0){nv_n.nv_push(nv_r);return(nv_n)};nv_n.nv_push(nv_r.nv_slice(0,nv_s));nv_n.nv_push(nv_r.nv_slice(nv_s + 2,nv_t));nv_n.nv_push(nv_r.nv_slice(nv_t + 2));return(nv_n)};function nv_i(nv_r,nv_e,nv_i){nv_r = nv_r.nv_toString();if (nv_r.nv_indexOf(nv_e) < 0 && nv_r.nv_indexOf(nv_i) < 0){return(true)};return(false)};function nv_n(nv_r,nv_e,nv_i){nv_r = nv_r.nv_toString();if (nv_r.nv_indexOf(nv_e) > -1 && nv_r.nv_indexOf(nv_i) < 0){return(true)};return(false)};nv_module.nv_exports = ({"nv_splitDollors":nv_r,"nv_replaceChars":nv_e,"nv_isOnlyCharExist":nv_n,"nv_isCharExist":nv_i,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/2635.wxml']={};
f_['./asyncPackages/standardLanding/2635.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/2635.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/2635.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/2635.wxml']['tools']();
f_['./asyncPackages/standardLanding/2635.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/2635.wxml']['cdn']();

f_['./asyncPackages/standardLanding/29c5.wxml']={};
f_['./asyncPackages/standardLanding/29c5.wxml']['tool'] =f_['./asyncPackages/standardLanding/e0dc.wxs'] || nv_require("p_./asyncPackages/standardLanding/e0dc.wxs");
f_['./asyncPackages/standardLanding/29c5.wxml']['tool']();

f_['./asyncPackages/standardLanding/2bb2.wxml']={};
f_['./asyncPackages/standardLanding/2bb2.wxml']['tool'] =f_['./asyncPackages/standardLanding/8f4f.wxs'] || nv_require("p_./asyncPackages/standardLanding/8f4f.wxs");
f_['./asyncPackages/standardLanding/2bb2.wxml']['tool']();

f_['./asyncPackages/standardLanding/2d7d.wxml']={};
f_['./asyncPackages/standardLanding/2d7d.wxml']['tools'] =f_['./asyncPackages/standardLanding/4d0a.wxs'] || nv_require("p_./asyncPackages/standardLanding/4d0a.wxs");
f_['./asyncPackages/standardLanding/2d7d.wxml']['tools']();

f_['./asyncPackages/standardLanding/2d96.wxml']={};
f_['./asyncPackages/standardLanding/2d96.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/2d96.wxml']['tools']();

f_['./asyncPackages/standardLanding/31a4.wxs'] = nv_require("p_./asyncPackages/standardLanding/31a4.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_t = ({"nv_sku":({"nv_card":"width: 270rpx;height: 352rpx;flex-direction: column;align-items: center;justify-content: center;border-radius: 18rpx;","nv_img":({"nv_style":"width: 246rpx;height: 246rpx;border-radius: 18rpx;",}),"nv_info":({"nv_style":"height: 80rpx;width: 270rpx;padding: 6rpx 12rpx 8rpx 12rpx;","nv_info_top":({"nv_style":"width: 100%;margin-bottom: -4rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 26rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 36rpx;letter-spacing: 0;","nv_price_unit":"font-size: 24rpx;letter-spacing: 0;",}),}),}),});var nv_e = function nv_e(){return(nv_t.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/45e8.wxml']={};
f_['./asyncPackages/standardLanding/45e8.wxml']['tool'] =f_['./asyncPackages/standardLanding/b207.wxs'] || nv_require("p_./asyncPackages/standardLanding/b207.wxs");
f_['./asyncPackages/standardLanding/45e8.wxml']['tool']();

f_['./asyncPackages/standardLanding/4d0a.wxs'] = nv_require("p_./asyncPackages/standardLanding/4d0a.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_minLength = 50;var nv_maxLength = 180;var nv_venusReg = nv_getRegExp('//(p0|p1|p2|osp|img).meituan.net');var nv_imgReg = nv_getRegExp('.(gif|jpg|jpeg|png|GIF|JPG|PNG)');var nv_isGifReg = nv_getRegExp('.(gif|GIF)$');var nv_isPreGifReg = nv_getRegExp('.(gif_1)$');var nv_httpReg = nv_getRegExp('^http:','i');var nv_defaultSrc = 'https://p0.meituan.net/mallimgs/11a2db776e3d83d0f2be72d2a8e4ffcd9552.png';function nv_isVenus(nv_src){return(nv_venusReg.nv_test(nv_src))};function nv_isGif(nv_src){return(nv_isGifReg.nv_test(nv_src))};function nv_isWebp(nv_src){return(nv_src.nv_indexOf('.webp') > -1 || nv_src.nv_indexOf('format\x3dwebp') > -1)};function nv_isPreGif(nv_src){return(nv_isPreGifReg.nv_test(nv_src))};function nv_leadoffFrame(nv_src){if (nv_isGif(nv_src)){nv_src += '@format\x3dpng'};return(nv_src)};function nv_parseLenStr(nv_numStr,nv_deviceW,nv_radix){if (!nv_radix)nv_radix = 0;;var nv_newStr = '' + nv_numStr;if (nv_newStr.nv_lastIndexOf('px') === -1 && nv_newStr.nv_lastIndexOf('rpx') === -1){return(0)};var nv_n = 1;if (nv_newStr.nv_lastIndexOf('rpx') !== -1){if (nv_deviceW > 0){nv_n = nv_deviceW / 750}} else {if (nv_newStr.nv_lastIndexOf('px') !== -1){nv_n = 2}};var nv_parsed = nv_parseFloat(nv_parseInt(nv_numStr,nv_radix || 0) * nv_n).nv_toFixed(0);if (nv_isNaN(nv_parsed))return(0);;return(nv_parsed)};function nv_getDefaultQuality(nv_deviceGrading){var nv_result = 75;if (nv_deviceGrading === 0){nv_result = 40};if (nv_deviceGrading === 1){nv_result = 45};return(nv_result)};function nv_getPNGDefaultQuality(nv_deviceGrading){var nv_result = 85;if (nv_deviceGrading === 0){nv_result = 50};if (nv_deviceGrading === 1){nv_result = 55};return(nv_result)};function nv_transformSrc(nv_src,nv_conf,nv_useWebpUrl,nv_deviceW,nv_deviceGrading,nv_imgUpgrade,nv_imgDegradeMode){var nv_enableClip = true;if (!nv_src || !nv_imgReg.nv_test(nv_src) || nv_src === nv_defaultSrc){return(({nv_url:nv_defaultSrc,}))};var nv_newUrl = nv_src.nv_trim().nv_replace(nv_httpReg,'https:');if (!nv_isVenus(nv_newUrl) || nv_isWebp(nv_newUrl) || nv_isPreGif(nv_newUrl) || nv_newUrl.nv_indexOf('@') > -1){return(({nv_url:nv_newUrl,nv_progressiveUrl:nv_newUrl,}))};nv_useWebpUrl = nv_conf.nv_useWebp === false ? false:nv_useWebpUrl;if (nv_isGif(nv_newUrl)){return(({nv_url:nv_useWebpUrl ? nv_img2Webp(nv_newUrl):nv_newUrl,nv_progressiveUrl:nv_leadoffFrame(nv_newUrl),}))};var nv_progressiveUrl = nv_newUrl;var nv_width = nv_conf.nv_width || 0;var nv_height = nv_conf.nv_height || 0;var nv_quality = nv_conf.nv_quality || 0;var nv_watermark = nv_conf.nv_watermark || 0;var nv_minify = nv_conf.nv_minify || 0;var nv_w = nv_parseLenStr(nv_width,nv_deviceW);var nv_h = nv_parseLenStr(nv_height,nv_deviceW);var nv_isProgressive = nv_conf.nv_isProgressive;var nv_progressiveWith = nv_conf.nv_progressiveWith || 0;var nv_progressiveHeight = nv_conf.nv_progressiveHeight || 0;var nv_pw = nv_isProgressive ? nv_parseLenStr(nv_progressiveWith,nv_deviceW):0;var nv_ph = nv_isProgressive ? nv_parseLenStr(nv_progressiveHeight,nv_deviceW):0;var nv_DEFAULT_QUALITY = nv_getDefaultQuality(nv_deviceGrading) || 75;var nv_PNG_DEFAULT_QUALITY = nv_getPNGDefaultQuality(nv_deviceGrading) || 85;if (nv_enableClip && (nv_w || nv_quality || nv_minify || nv_watermark)){nv_newUrl += '@';nv_progressiveUrl += '@';if (nv_w){if (nv_imgUpgrade || nv_imgDegradeMode !== 'degrade'){nv_newUrl += nv_w + 'w';nv_progressiveUrl += nv_pw ? nv_pw + 'w':nv_parseInt(nv_w / 7.5) + 'w'} else {nv_newUrl += nv_parseInt(nv_w / 3) + 'w'};if (nv_h){if (nv_imgUpgrade || nv_imgDegradeMode !== 'degrade'){nv_newUrl += '_' + nv_h + 'h';nv_progressiveUrl += '_' + (nv_ph ? nv_ph + 'h':nv_parseInt(nv_h / 7.5) + 'h')} else {nv_newUrl += '_' + nv_parseInt(nv_h / 3) + 'h'}};nv_newUrl += '_1e_1l';nv_progressiveUrl += '_1e_1l'};if (nv_quality){nv_newUrl += '_' + nv_quality + 'Q';nv_progressiveUrl += '_' + nv_parseInt(nv_quality / 1.6) + 'Q'} else if (nv_newUrl.nv_indexOf('.png') > -1){nv_newUrl += '_' + nv_PNG_DEFAULT_QUALITY + 'Q';nv_progressiveUrl += '_' + nv_PNG_DEFAULT_QUALITY + 'Q'} else {nv_newUrl += '_' + nv_DEFAULT_QUALITY + 'Q';nv_progressiveUrl += '_' + nv_DEFAULT_QUALITY + 'Q'};if (nv_minify){nv_newUrl += '_' + nv_minify + 'm';nv_progressiveUrl += '_' + nv_parseInt(nv_minify * 7.5) + 'm'};if (nv_watermark){nv_newUrl += '|' + nv_watermark;nv_progressiveUrl += '|' + nv_watermark}};if (nv_useWebpUrl){nv_newUrl = nv_img2Webp(nv_newUrl);nv_progressiveUrl = nv_img2Webp(nv_progressiveUrl)};return(({nv_url:nv_newUrl,nv_progressiveUrl:nv_progressiveUrl,}))};function nv_img2Webp(nv_url){return(nv_url + '.webp')};function nv_openWebpAttr(nv_src,nv_useWebpUrl){if (!nv_src || !nv_imgReg.nv_test(nv_src) || nv_src === nv_defaultSrc){return(false)};var nv_newUrl = nv_src.nv_trim().nv_replace(nv_httpReg,'https:');if (!nv_isVenus(nv_newUrl) || nv_isWebp(nv_newUrl) || nv_newUrl.nv_lastIndexOf('.gif') !== -1 || nv_newUrl.nv_indexOf('@') > -1){return(nv_isWebp(nv_newUrl) && nv_useWebpUrl)};return(nv_useWebpUrl)};function nv_getPlaceHolderSize(nv_conf){var nv_width = nv_conf.nv_width || 0;var nv_height = nv_conf.nv_height || 0;var nv_w = nv_parseLenStr(nv_width,0);var nv_h = nv_parseLenStr(nv_height,0);var nv_placeHolderSize = Math.nv_min(nv_w,nv_h) / 2;if (nv_placeHolderSize < nv_minLength){nv_placeHolderSize = 0};if (nv_placeHolderSize > nv_maxLength){nv_placeHolderSize = nv_maxLength};return(nv_placeHolderSize)};function nv_isML(nv_cfg){if (!nv_cfg){return(false)};return(nv_parseInt(nv_cfg.nv_width,10) >= 80 || nv_parseInt(nv_cfg.nv_height,10) >= 80)};function nv_webpLoadSuccessForOriginQuality(nv_e,nv_ins){nv_ins.nv_callMethod('webpLoadSuccess');nv_ins.nv_requestAnimationFrame((function (){var nv_lowImg = nv_ins.nv_selectComponent('.low-quality');nv_lowImg && nv_lowImg.nv_addClass('hidden')}))};nv_module.nv_exports = ({nv_isML:nv_isML,nv_transformSrc:nv_transformSrc,nv_getPlaceHolderSize:nv_getPlaceHolderSize,nv_openWebpAttr:nv_openWebpAttr,nv_webpLoadSuccessForOriginQuality:nv_webpLoadSuccessForOriginQuality,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/4d61.wxs'] = nv_require("p_./asyncPackages/standardLanding/4d61.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_t,nv_a,nv_e){var nv_n = "40vw";var nv_o = "calc(" + (nv_t || 40 + nv_a || 40) + "px + 24rpx - 50vh)";if (nv_e){nv_n = (nv_e.nv_x || 0) + "rpx";nv_o = (nv_e.nv_y || 0) + "rpx"};return("transform: translateX(" + nv_n + ") translateY(" + nv_o + ")")};nv_module.nv_exports = ({"nv_getClosePosition":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/582d.wxml']={};
f_['./asyncPackages/standardLanding/582d.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/582d.wxml']['dateUtil']();

f_['./asyncPackages/standardLanding/59e9.wxml']={};
f_['./asyncPackages/standardLanding/59e9.wxml']['tools'] =nv_require("m_./asyncPackages/standardLanding/59e9.wxml:tools");
function np_5(){var nv_module={nv_exports:{}};var nv_slice = (function (nv_str){if (!nv_str)return('');;if (nv_str && ['¥','￥'].nv_indexOf(nv_str[(0)]) > -1){return(nv_str.nv_slice(1))} else {return(nv_str)}});nv_module.nv_exports.nv_slice = nv_slice;return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/5bd2.wxml']={};
f_['./asyncPackages/standardLanding/5bd2.wxml']['tools'] =f_['./asyncPackages/standardLanding/7be1.wxs'] || nv_require("p_./asyncPackages/standardLanding/7be1.wxs");
f_['./asyncPackages/standardLanding/5bd2.wxml']['tools']();

f_['./asyncPackages/standardLanding/5f2e.wxml']={};
f_['./asyncPackages/standardLanding/5f2e.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/5f2e.wxml']['dateUtil']();

f_['./asyncPackages/standardLanding/6011.wxml']={};
f_['./asyncPackages/standardLanding/6011.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/6011.wxml']['dateUtil']();

f_['./asyncPackages/standardLanding/61b3.wxml']={};
f_['./asyncPackages/standardLanding/61b3.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/61b3.wxml']['tools']();

f_['./asyncPackages/standardLanding/61e8.wxs'] = nv_require("p_./asyncPackages/standardLanding/61e8.wxs");
function np_6(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");nv_i = nv_n.nv_slice(0,nv_t).nv_join("");return(nv_i)};return(nv_e)};var nv_e = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");if (nv_t >= 0){nv_i = nv_n.nv_slice(nv_t + 1).nv_join("");return(nv_i)}};return("")};var nv_i = function nv_r(nv_e){return("z-index: " + (3 - nv_e) + ";")};nv_module.nv_exports = ({"nv_getPreTitle":nv_r,"nv_getAfterTitle":nv_e,"nv_calItemIndex":nv_i,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/7158.wxs'] = nv_require("p_./asyncPackages/standardLanding/7158.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({"nv_t":function nv_e(nv_t,nv_f){if (!nv_f)nv_f = ".png";;return("https://s3plus.meituan.net/v1/mss_1f3dca8fe8534e6fa640054bf3ad2ba6/grocery-fe-cdn/mpimages/" + nv_t + nv_f)},});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/72f9.wxs'] = nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_r(nv_r){nv_r = nv_r.nv_toString();return(nv_r[(1)] ? nv_r:"0" + nv_r)};var nv_t = function nv_t(nv_e){if (!nv_e)return("");;var nv_o = nv_getDate(nv_e);var nv_n = nv_o.nv_getFullYear();var nv_a = nv_o.nv_getMonth() + 1;var nv_u = nv_o.nv_getDate();var nv_i = nv_r(nv_o.nv_getHours());var nv_f = nv_r(nv_o.nv_getMinutes());return([nv_n,nv_a,nv_u].nv_join("/") + " " + [nv_i,nv_f].nv_join(":"))};var nv_e = function nv_t(nv_e,nv_o){var nv_n = ({"nv_hour":"00","nv_minute":"00","nv_second":"00",});if (nv_e && nv_o && nv_o > nv_e){var nv_a = Math.nv_floor((nv_o - nv_e) / 1000);var nv_u = nv_o - nv_e;if (nv_u > 0){nv_n.nv_hour = nv_r(Math.nv_floor(nv_a / 3600));nv_n.nv_minute = nv_r(Math.nv_floor(nv_a / 60 % 60));nv_n.nv_second = nv_r(nv_a % 60)}};return(nv_n)};nv_module.nv_exports = ({"nv_formatTimestampToMinute":nv_t,"nv_formatCountTime":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/7be1.wxs'] = nv_require("p_./asyncPackages/standardLanding/7be1.wxs");
function np_9(){var nv_module={nv_exports:{}};function nv_r(nv_r,nv_t,nv_e,nv_o){if (nv_r && nv_t === "bottom"){if (nv_e && nv_o){return("168rpx")} else if (nv_e){return("68rpx")}};return(nv_o ? "98rpx":"0")};nv_module.nv_exports = ({"nv_calBottom":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/7fa4.wxml']={};
f_['./asyncPackages/standardLanding/7fa4.wxml']['base'] =f_['./asyncPackages/standardLanding/4d61.wxs'] || nv_require("p_./asyncPackages/standardLanding/4d61.wxs");
f_['./asyncPackages/standardLanding/7fa4.wxml']['base']();

f_['./asyncPackages/standardLanding/8444.wxml']={};
f_['./asyncPackages/standardLanding/8444.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/8444.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/8444.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/8444.wxml']['tools']();
f_['./asyncPackages/standardLanding/8444.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/8444.wxml']['cdn']();

f_['./asyncPackages/standardLanding/8a2e.wxml']={};
f_['./asyncPackages/standardLanding/8a2e.wxml']['tools'] =nv_require("m_./asyncPackages/standardLanding/8a2e.wxml:tools");
function np_10(){var nv_module={nv_exports:{}};function nv_transformSubTitle(nv_subTitle){if (nv_subTitle){return(nv_subTitle.nv_split(','))};return([])};nv_module.nv_exports = ({nv_transformSubTitle:nv_transformSubTitle,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/8ec3.wxml']={};
f_['./asyncPackages/standardLanding/8ec3.wxml']['mod'] =f_['./asyncPackages/standardLanding/c50e.wxs'] || nv_require("p_./asyncPackages/standardLanding/c50e.wxs");
f_['./asyncPackages/standardLanding/8ec3.wxml']['mod']();

f_['./asyncPackages/standardLanding/8f4f.wxs'] = nv_require("p_./asyncPackages/standardLanding/8f4f.wxs");
function np_11(){var nv_module={nv_exports:{}};var nv_r = nv_require("p_./asyncPackages/standardLanding/f8fd.wxs")();var nv_e = function nv_r(nv_e){if (!nv_e)return("");;if (nv_e && ["¥","￥"].nv_indexOf(nv_e[(0)]) > -1){return(nv_e.nv_slice(1))} else {return(nv_e)}};var nv_t = function nv_e(nv_t){switch(nv_t){case 1:return(nv_r.nv_TWO.nv_popContainer);case 2:return(nv_r.nv_THREE.nv_popContainer);case 3:return(nv_r.nv_FOUR.nv_popContainer);case 4:return(nv_r.nv_ANIMATION.nv_popContainer);case 5:return(nv_r.nv_SIX.nv_popContainer);}};var nv_n = function nv_r(nv_e){switch(nv_e){case 1:return("top: 48rpx;right: 20rpx;");case 2:return("top: 48rpx;right: 20rpx;");case 3:return("top: 88rpx;right: 20rpx;");case 4:return("top: 48rpx;right: 20rpx;");case 5:return("top: 48rpx;right: 20rpx;");default:return("top: 0rpx;right: 20rpx;");}};var nv_a = function nv_r(nv_e){switch(nv_e){case 1:return(({"nv_width":"624rpx","nv_height":"824rpx",}));case 2:return(({"nv_width":"624rpx","nv_height":"690rpx",}));case 3:return(({"nv_width":"624rpx","nv_height":"1090rpx",}));case 4:return(({"nv_width":"624rpx","nv_height":"824rpx",}));case 5:return(({"nv_width":"624rpx","nv_height":"922rpx",}));}};var nv_p = function nv_r(nv_e){switch(nv_e){case 1:return("height: 700rpx;margin-top: -700rpx;");case 2:return("height: 566rpx;margin-top: -566rpx;");case 3:return("height: 967rpx;margin-top: -967rpx;");case 4:return("height: 700rpx;margin-top: -700rpx;");case 5:return("height: 798rpx;margin-top: -798rpx;");}};var nv_i = function nv_r(nv_e){switch(nv_e){case 1:return("margin-top:30rpx;");case 2:return("margin-top:30rpx;");case 3:return("margin-top:30rpx;");case 4:return("margin-top:24rpx;");case 5:return("margin-top:24rpx;");}};var nv_c = function nv_e(nv_t){switch(nv_t){case 1:return(nv_r.nv_TWO.nv_sku);case 2:return(nv_r.nv_THREE.nv_sku);case 3:return(nv_r.nv_FOUR.nv_sku);case 4:return(nv_r.nv_ANIMATION.nv_sku);case 5:return(nv_r.nv_SIX.nv_sku);}};var nv_s = function nv_r(nv_e){switch(nv_e){case 1:return("");case 2:return("");case 3:return("margin-top:40rpx;");case 4:return("");case 5:return("");}};var nv_u = function nv_r(nv_e,nv_t,nv_n,nv_a){var nv_p = 1;var nv_i = 0;var nv_c = -1;if (!nv_a){nv_e = nv_e + nv_t.nv_length - 1};if (nv_n === nv_t.nv_length - 1 && nv_e === 0)nv_c = nv_t.nv_length - 1;;if (nv_e === nv_t.nv_length - 1 && nv_n === 0)nv_p = 1 - nv_t.nv_length;;var nv_s = nv_n - nv_e % nv_t.nv_length === nv_i;var nv_u = nv_n - nv_e % nv_t.nv_length === nv_c;var nv_o = nv_n - nv_e % nv_t.nv_length === nv_p;if (nv_s)return(({"nv_cardStyle":"transform: none;border-radius: 18rpx;box-shadow: 0 6px 25px -5px #FF3E31;z-index:5;","nv_imgStyle":"border-radius: 16rpx;",}));;if (nv_u)return(({"nv_cardStyle":"transform: scale(0.763358) translate(-90%, 0);border-radius: 13.85rpx;z-index:3;","nv_imgStyle":"border-radius: 12rpx;",}));;if (nv_o)return(({"nv_cardStyle":"transform: scale(0.763358) translate(90%, 0);border-radius: 13.85rpx;z-index:4;","nv_imgStyle":"border-radius: 12rpx;",}));;return(({"nv_cardStyle":"transform: none;opacity:0;z-index:2;","nv_imgStyle":"",}))};var nv_o = "https://p1.meituan.net/travelcube/41c90fd1ca1c0411934e6c6b1a07311a12481.png";var nv_x = "https://p0.meituan.net/ingee/6cbd4684410183938053c70c798cc4cb119550.png";nv_module.nv_exports = ({"nv_slice":nv_e,"nv_calBGImgType":nv_a,"nv_titleImg":nv_o,"nv_btnImg":nv_x,"nv_calNewItemStyle":nv_u,"nv_calPopContentStyle":nv_t,"nv_calCloseBtnStyle":nv_n,"nv_calBtnStyle":nv_i,"nv_calSkuStyle":nv_c,"nv_calBgImgStyle":nv_p,"nv_calBasePop":nv_s,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/901f.wxs'] = nv_require("p_./asyncPackages/standardLanding/901f.wxs");
function np_12(){var nv_module={nv_exports:{}};function nv_r(){var nv_r = "position: absolute;margin-right: 0;border: none;overflow: hidden;border-radius: 15rpx 15rpx 15rpx 14rpx;";return(nv_r)};function nv_e(nv_r,nv_e){var nv_n = "position: absolute;width: 240rpx; height: 240rpx;transition: transform 0.3s, z-index 0.1s, filter 0.3s;border: none;overflow: hidden;border-radius: 16rpx;";if ((nv_r + nv_e) % 4 === 0)nv_n += "transform: translate3d(150rpx, 0, 0) scale(1.167) ;z-index: 4;padding: 2rpx;background-image: linear-gradient(90deg, #FF6F11, #FF1105);"; else if ((nv_r + nv_e) % 4 === 3)nv_n += "transform: translate3d(278rpx, 0, 0) scale(0.833);z-index: 3;padding: 2rpx;filter: brightness(0.8);background-color: #FFD1A6"; else if ((nv_r + nv_e) % 4 === 2)nv_n += "transform: translate3d(316rpx, 0, 0) scale(0.677);z-index: 1;padding: 2rpx;filter: brightness(0.6);background-color: #FFD1A6;opacity: 0.6;"; else if ((nv_r + nv_e) % 4 === 1)nv_n += "transform: translate3d(0, 0, 0) scale(0.833);z-index: 2;filter: brightness(0.8);padding: 2rpx;background-color: #FFD1A6";;return(nv_n)};nv_module.nv_exports = ({"nv_getSkuStyle":nv_r,"nv_getWrapStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/9900.wxs'] = nv_require("p_./asyncPackages/standardLanding/9900.wxs");
function np_13(){var nv_module={nv_exports:{}};var nv_e = ({"nv_couponList":"查看红包","nv_close":"立即使用",});function nv_r(nv_r){if (nv_r !== "useNow"){return(nv_e[((nt_0=(nv_r),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || "查看红包")}};function nv_i(nv_e){nv_console.nv_log(127,nv_JSON.nv_stringify(nv_e));for(var nv_r = 0;nv_r < nv_e.nv_length;nv_r++){var nv_i = nv_e[((nt_1=(nv_r),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];if (nv_i.nv_title){var nv_t = nv_i.nv_title;if (nv_t[(0)] === "【"){nv_i.nv_tag = nv_t.nv_split("】")[(0)].nv_slice(1) || "";nv_i.nv_title = nv_t.nv_split("】")[(1)]}};if (nv_i.nv_reducePrice){var nv_c = nv_i.nv_reducePrice;var nv_u = nv_c.nv_length;if (nv_c[((nt_5=(nv_u - 1),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] === "折"){nv_i.nv_reducePrice = nv_c.nv_split("折")[(0)];nv_i.nv_afterTag = "折"}};if (nv_i.nv_reducePriceType === 1){nv_i.nv_reducePriceNumber = nv_i.nv_reducePrice.nv_substring(0,nv_i.nv_reducePrice.nv_length - 1);nv_i.nv_reducePriceLast = nv_i.nv_reducePrice.nv_substring(nv_i.nv_reducePrice.nv_length - 1,nv_i.nv_reducePrice.nv_length)}};nv_console.nv_log(128,nv_JSON.nv_stringify(nv_e));return(nv_e || [])};nv_module.nv_exports = ({"nv_formatLists":nv_i,"nv_getBtnText":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/9b1b.wxml']={};
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools']();
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools'] =f_['./asyncPackages/standardLanding/a056.wxs'] || nv_require("p_./asyncPackages/standardLanding/a056.wxs");
f_['./asyncPackages/standardLanding/9b1b.wxml']['tools']();
f_['./asyncPackages/standardLanding/9b1b.wxml']['seperation'] =f_['./asyncPackages/standardLanding/2139.wxs'] || nv_require("p_./asyncPackages/standardLanding/2139.wxs");
f_['./asyncPackages/standardLanding/9b1b.wxml']['seperation']();

f_['./asyncPackages/standardLanding/a056.wxs'] = nv_require("p_./asyncPackages/standardLanding/a056.wxs");
function np_14(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({"nv_image":function nv_e(nv_t,nv_n,nv_u){nv_n = nv_n || 0;nv_u = nv_u || "png";return("https://p" + nv_n + ".meituan.net/travelcube/" + nv_t + "." + nv_u)},});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/a365.wxml']={};
f_['./asyncPackages/standardLanding/a365.wxml']['tool'] =f_['./asyncPackages/standardLanding/ddc9.wxs'] || nv_require("p_./asyncPackages/standardLanding/ddc9.wxs");
f_['./asyncPackages/standardLanding/a365.wxml']['tool']();

f_['./asyncPackages/standardLanding/a7a9.wxml']={};
f_['./asyncPackages/standardLanding/a7a9.wxml']['tools'] =f_['./asyncPackages/standardLanding/8f4f.wxs'] || nv_require("p_./asyncPackages/standardLanding/8f4f.wxs");
f_['./asyncPackages/standardLanding/a7a9.wxml']['tools']();

f_['./asyncPackages/standardLanding/b207.wxs'] = nv_require("p_./asyncPackages/standardLanding/b207.wxs");
function np_15(){var nv_module={nv_exports:{}};var nv_r = ({"nv_sku":({"nv_card":"align-items: center;justify-content: center;width: 262rpx;height: 398rpx;transition: all 0.7s linear 0s;flex-direction: column;position: relative;","nv_img":({"nv_style":"width: 238rpx;height: 238rpx;",}),"nv_info":({"nv_style":"height: 133rpx;width: 238rpx;padding: 4rpx 12rpx 12rpx 12rpx;","nv_info_top":({"nv_style":"","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;display: -webkit-box; overflow: hidden;-webkit-line-clamp: 2;-webkit-box-orient: vertical;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_e = function nv_e(){return(nv_r.nv_sku)};var nv_t = function nv_r(nv_e,nv_t,nv_i,nv_n){var nv_a = 1;var nv_l = 0;var nv_o = -1;if (!nv_n){nv_e = nv_e + nv_t.nv_length - 1};if (nv_i === nv_t.nv_length - 1 && nv_e === 0)nv_o = nv_t.nv_length - 1;;if (nv_e === nv_t.nv_length - 1 && nv_i === 0)nv_a = 1 - nv_t.nv_length;;var nv_s = nv_i - nv_e % nv_t.nv_length === nv_l;var nv_d = nv_i - nv_e % nv_t.nv_length === nv_o;var nv_p = nv_i - nv_e % nv_t.nv_length === nv_a;if (nv_s)return(({"nv_cardStyle":"transform: none;border-radius: 18rpx;box-shadow: 0 6px 25px -5px #FF3E31;z-index:5;","nv_imgStyle":"border-radius: 16rpx;",}));;if (nv_d)return(({"nv_cardStyle":"transform: scale(0.763358) translate(-90%, 0);border-radius: 13.85rpx;z-index:3;","nv_imgStyle":"border-radius: 12rpx;",}));;if (nv_p)return(({"nv_cardStyle":"transform: scale(0.763358) translate(90%, 0);border-radius: 13.85rpx;z-index:4;","nv_imgStyle":"border-radius: 12rpx;",}));;return(({"nv_cardStyle":"transform: none;opacity:0;z-index:2;","nv_imgStyle":"",}))};nv_module.nv_exports = ({"nv_calNewItemStyle":nv_t,"nv_calSkuStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/bdc1.wxs'] = nv_require("p_./asyncPackages/standardLanding/bdc1.wxs");
function np_16(){var nv_module={nv_exports:{}};var nv_e = 3;var nv_t = 9;var nv_r = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(0,nv_r):nv_n)};var nv_n = function nv_e(nv_t){if (!nv_t)return("");;var nv_r = nv_t.nv_indexOf("折");var nv_n = nv_t;if (nv_r >= 0){nv_n = nv_t.nv_slice(0,nv_r)};nv_r = nv_n.nv_indexOf(".");return(nv_r >= 0 ? nv_n.nv_slice(nv_r + 1):"")};var nv_i = function nv_t(nv_n){var nv_i = nv_r(nv_n);return(nv_i.nv_length >= nv_e ? "font-size: 38rpx":"")};var nv_a = function nv_e(nv_r,nv_n){function nv_e(nv_e){var nv_r = nv_getDate(nv_e);var nv_n = nv_r.nv_getFullYear();var nv_i = nv_r.nv_getMonth() + 1 > nv_t ? nv_r.nv_getMonth() + 1:"0" + (nv_r.nv_getMonth() + 1);var nv_a = nv_r.nv_getDate() > nv_t ? nv_r.nv_getDate():"0" + nv_r.nv_getDate();return(nv_n + "." + nv_i + "." + nv_a)};var nv_i = nv_e(nv_r);var nv_a = nv_e(nv_n);var nv_o = nv_e(nv_getDate());if (nv_a === nv_o){return("今天过期")} else {return(nv_i + "~" + nv_a)}};var nv_o = function nv_e(nv_t){var nv_r = nv_t ? nv_t.nv_indexOf("折"):-1;if (nv_r !== -1){return(nv_t.nv_slice(0,nv_r))};return(nv_t)};function nv_u(nv_e){return(nv_e.nv_slice(1))};nv_module.nv_exports = ({"nv_formatDate":nv_a,"nv_fontSizeStr":nv_o,"nv_getCouponPriceStyle":nv_i,"nv_getIntSection":nv_r,"nv_getDecimalSection":nv_n,"nv_getGoodsAmount":nv_u,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/beba.wxs'] = nv_require("p_./asyncPackages/standardLanding/beba.wxs");
function np_17(){var nv_module={nv_exports:{}};var nv_t = function nv_t(nv_r,nv_i){return(nv_r.nv_indexOf(nv_i) !== -1)};var nv_r = function nv_r(nv_i,nv_n,nv_e){var nv_a = 0;var nv_f = 0;if (nv_t([0,1,2],nv_i)){nv_f -= nv_n.nv_height + nv_e};if (nv_t([6,5,4],nv_i)){nv_f += nv_n.nv_height + nv_e};if (nv_t([0,7,6],nv_i)){nv_a -= nv_n.nv_width + nv_e};if (nv_t([2,3,4],nv_i)){nv_a += nv_n.nv_width + nv_e};return("transform: translateX(" + nv_a + "rpx) translateY(" + nv_f + "rpx);")};nv_module.nv_exports = ({"nv_getPosition":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/bf27.wxml']={};
f_['./asyncPackages/standardLanding/bf27.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/bf27.wxml']['tools']();
f_['./asyncPackages/standardLanding/bf27.wxml']['utils'] =nv_require("m_./asyncPackages/standardLanding/bf27.wxml:utils");
function np_18(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_scrollViewStyle:(function (nv_couponLength){var nv_height = 0;if (nv_couponLength === 1){nv_height = 174};if (nv_couponLength > 3){nv_height = 552};return(nv_height > 0 ? ('height:' + nv_height + 'rpx'):'')}),nv_formatTimeToDay:(function (nv_time,nv_flag){if (!nv_time)return('');;nv_flag = nv_flag || '/';var nv_date = nv_getDate(+nv_time);var nv_year = nv_date.nv_getFullYear();var nv_month = nv_date.nv_getMonth() + 1;var nv_day = nv_date.nv_getDate();return([nv_year,nv_month,nv_day].nv_map((function (nv_n){nv_n = nv_n.nv_toString();return(nv_n[(1)] ? nv_n:'0' + nv_n)})).nv_join(nv_flag))}),nv_formatDiscount:(function (nv_discount){nv_discount = +nv_discount / 10;if (nv_discount % 1 === 0){return(nv_discount)} else {return(Number)(nv_discount.nv_toFixed(2))}}),nv_clacCloseBtnOffset:(function (nv_couponLength,nv_recallStyle){if (nv_recallStyle === 'v2'){var nv_btnOffsetHeight = -90;var nv_btnOffsetWidth = 534;return('top: ' + nv_btnOffsetHeight + 'rpx;' + 'left: ' + nv_btnOffsetWidth + 'rpx')};var nv_btnOffsetStyle = 96;if (nv_couponLength >= 3){nv_btnOffsetStyle = -112} else if (nv_couponLength === 2){nv_btnOffsetStyle = 0} else if (nv_couponLength === 1){nv_btnOffsetStyle = 72};return('top: ' + nv_btnOffsetStyle + 'rpx')}),nv_clacPopStyle:(function (nv_couponLength){var nv_height = 760;if (nv_couponLength >= 3){nv_height = 920} else if (nv_couponLength === 2){nv_height = 700} else if (nv_couponLength === 1){nv_height = 540};return('max-height: ' + nv_height + 'rpx')}),nv_clacPaddingStyle:(function (nv_couponLength){if (nv_couponLength === 1){return('padding-bottom: 152rpx')} else if (nv_couponLength <= 3){return('padding-bottom: 168rpx')} else {return('padding-bottom: 30rpx')}}),nv_formatMoney:(function (nv_moneyUnFormat,nv_digit){var nv_numMoney = +nv_moneyUnFormat / 100;if (nv_numMoney % 1 === 0){return(nv_numMoney)} else {return(Number)(nv_numMoney.nv_toFixed(nv_digit || 2))}}),});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/c501.wxml']={};
f_['./asyncPackages/standardLanding/c501.wxml']['util'] =f_['./asyncPackages/standardLanding/9900.wxs'] || nv_require("p_./asyncPackages/standardLanding/9900.wxs");
f_['./asyncPackages/standardLanding/c501.wxml']['util']();

f_['./asyncPackages/standardLanding/c50e.wxs'] = nv_require("p_./asyncPackages/standardLanding/c50e.wxs");
function np_19(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");nv_i = nv_n.nv_slice(0,nv_t).nv_join("");return(nv_i)};return(nv_e)};var nv_e = function nv_r(nv_e){if (!nv_e){return("")};if (nv_e.nv_indexOf("$") >= 0){var nv_i = "";var nv_n = nv_e.nv_split("");var nv_t = nv_n.nv_indexOf("$");if (nv_t >= 0){nv_i = nv_n.nv_slice(nv_t + 1).nv_join("");return(nv_i)}};return("")};nv_module.nv_exports = ({"nv_getPreTitle":nv_r,"nv_getAfterTitle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/c5aa.wxs'] = nv_require("p_./asyncPackages/standardLanding/c5aa.wxs");
function np_20(){var nv_module={nv_exports:{}};var nv_t = ({"nv_sku":({"nv_card":"width: 528rpx;height: 180rpx;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 180rpx;height: 180rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 180rpx;width: 330rpx;margin-left: 18rpx;","nv_info_top":({"nv_style":"width: 100%;height: 80rpx;justify-content: flex-start","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;justify-content: flex-start;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_e = function nv_e(){return(nv_t.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_e,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/c670.wxml']={};
f_['./asyncPackages/standardLanding/c670.wxml']['dateUtil'] =f_['./asyncPackages/standardLanding/72f9.wxs'] || nv_require("p_./asyncPackages/standardLanding/72f9.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['dateUtil']();
f_['./asyncPackages/standardLanding/c670.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['tools']();
f_['./asyncPackages/standardLanding/c670.wxml']['cdn'] =f_['./asyncPackages/standardLanding/7158.wxs'] || nv_require("p_./asyncPackages/standardLanding/7158.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['cdn']();
f_['./asyncPackages/standardLanding/c670.wxml']['styles'] =f_['./asyncPackages/standardLanding/901f.wxs'] || nv_require("p_./asyncPackages/standardLanding/901f.wxs");
f_['./asyncPackages/standardLanding/c670.wxml']['styles']();

f_['./asyncPackages/standardLanding/c82d.wxml']={};
f_['./asyncPackages/standardLanding/c82d.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/c82d.wxml']['tools']();

f_['./asyncPackages/standardLanding/c89f.wxml']={};
f_['./asyncPackages/standardLanding/c89f.wxml']['tools'] =f_['./asyncPackages/standardLanding/e293.wxs'] || nv_require("p_./asyncPackages/standardLanding/e293.wxs");
f_['./asyncPackages/standardLanding/c89f.wxml']['tools']();
f_['./asyncPackages/standardLanding/c89f.wxml']['seperation'] =f_['./asyncPackages/standardLanding/2139.wxs'] || nv_require("p_./asyncPackages/standardLanding/2139.wxs");
f_['./asyncPackages/standardLanding/c89f.wxml']['seperation']();

f_['./asyncPackages/standardLanding/d018.wxml']={};
f_['./asyncPackages/standardLanding/d018.wxml']['utils'] =f_['./asyncPackages/standardLanding/bdc1.wxs'] || nv_require("p_./asyncPackages/standardLanding/bdc1.wxs");
f_['./asyncPackages/standardLanding/d018.wxml']['utils']();

f_['./asyncPackages/standardLanding/d457.wxs'] = nv_require("p_./asyncPackages/standardLanding/d457.wxs");
function np_21(){var nv_module={nv_exports:{}};var nv_t = 0;var nv_o = -500;var nv_r = function nv_r(nv_a,nv_n){var nv_i = "top: " + nv_t + "rpx;transition: top 300ms ease-in";var nv_e = "top: " + nv_o + "rpx;transition: top 300ms ease-out";var nv_v = "bottom: " + nv_t + "rpx;transition: bottom 300ms ease-in";var nv_p = "bottom: " + nv_o + "rpx;transition: bottom 300ms ease-out";return(nv_a ? nv_n == "top" ? nv_i:nv_v:nv_n == "top" ? nv_e:nv_p)};var nv_a = function nv_t(nv_o,nv_r,nv_a,nv_n,nv_i,nv_e){var nv_v = nv_e || ({});var nv_p = nv_n;var nv_s = 98;var nv_m = 18;var nv_u = 9;if (nv_o === "bottom"){var nv_f = nv_v.nv_bottom || 0;nv_p = nv_f || nv_m;if (!nv_r){nv_p = nv_p + nv_i} else if (nv_a){nv_p = nv_p + nv_s}} else if (nv_o === "top"){var nv_b = (nv_v.nv_top || 0) + nv_u;nv_p += nv_b};return(nv_p)};var nv_n = function nv_t(nv_r){return(nv_r + ": " + nv_o + "rpx")};nv_module.nv_exports = ({"nv_animationHandle":nv_r,"nv_getTopOrBottomHeight":nv_a,"nv_animationInit":nv_n,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/ddc9.wxs'] = nv_require("p_./asyncPackages/standardLanding/ddc9.wxs");
function np_22(){var nv_module={nv_exports:{}};var nv_e = ({"nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 100%;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_t = function nv_t(){return(nv_e.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_t,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e023.wxml']={};
f_['./asyncPackages/standardLanding/e023.wxml']['tools'] =f_['./asyncPackages/standardLanding/e023.wxs'] || nv_require("p_./asyncPackages/standardLanding/e023.wxs");
f_['./asyncPackages/standardLanding/e023.wxml']['tools']();

f_['./asyncPackages/standardLanding/e023.wxs'] = nv_require("p_./asyncPackages/standardLanding/e023.wxs");
function np_23(){var nv_module={nv_exports:{}};function nv_t(nv_t){var nv_e = nv_getDate(nv_t);var nv_r = nv_e.nv_getFullYear();var nv_a = nv_e.nv_getMonth() + 1;nv_a = nv_a < 10 ? "0" + nv_a:nv_a;var nv_n = nv_e.nv_getDate();nv_n = nv_n < 10 ? "0" + nv_n:nv_n;return(nv_r + "." + nv_a + "." + nv_n)};nv_module.nv_exports = ({"nv_timeTransition":nv_t,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e0dc.wxs'] = nv_require("p_./asyncPackages/standardLanding/e0dc.wxs");
function np_24(){var nv_module={nv_exports:{}};var nv_e = ({"nv_popContainer":"margin-top:-658rpx;width: 528rpx;height: 492rpx;padding: 12rpx;display: flex;flex-wrap: wrap;justify-content: space-between;align-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;margin-bottom: 12rpx;border-radius: 0 0 12rpx 12rpx;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 168rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;margin-right: 3rpx;",}),}),}),});var nv_t = function nv_t(){return(nv_e.nv_sku)};nv_module.nv_exports = ({"nv_calSkuStyle":nv_t,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e293.wxs'] = nv_require("p_./asyncPackages/standardLanding/e293.wxs");
function np_25(){var nv_module={nv_exports:{}};var nv_e = function nv_e(nv_r){if (!nv_r)return("");;if (nv_r && ["¥","￥"].nv_indexOf(nv_r[(0)]) > -1){return(nv_r.nv_slice(1))} else {return(nv_r)}};var nv_r = function nv_e(nv_r){if (!nv_r)return("");;var nv_n = nv_r.nv_indexOf(".");if (nv_n > 0){return(nv_r.nv_slice(1,nv_n))};return(nv_r.nv_slice(1))};var nv_n = function nv_e(nv_r){if (!nv_r)return("");;var nv_n = nv_r.nv_indexOf(".");if (nv_n > 0){return(nv_r.nv_slice(nv_n))};return("")};var nv_t = function nv_e(nv_r){return(nv_r || ({"nv_text":[""],}))};var nv_i = function nv_e(nv_r){if (nv_r && nv_r.nv_replace){return(nv_r.nv_replace("¥",""))};return("")};var nv_u = function nv_e(nv_r,nv_n,nv_t){nv_r = nv_r || [];nv_t = nv_t || "type";var nv_i = nv_r.nv_filter(((function (nv_e){return(nv_e[((nt_1=(nv_t),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] === nv_n)})));return(nv_i[(0)])};var nv_l = function nv_e(nv_r,nv_n){return((nv_r || []).nv_some(((function (nv_e){return(nv_e === nv_n)}))))};var nv_o = function nv_e(nv_r){if (!nv_r)nv_r = "large";;var nv_n = ({"nv_mini":({"nv_width":"216rpx","nv_height":"290rpx",}),"nv_small":({"nv_width":"226rpx","nv_height":"290rpx",}),"nv_large":({"nv_width":"344rpx","nv_height":"517rpx",}),});return(nv_n[((nt_3=(nv_r || "large"),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))])};var nv_c = function nv_e(nv_r){var nv_n = +nv_r / 100;if (nv_n % 1 === 0){return(nv_n)} else {return(Number)(nv_n.nv_toFixed(2))}};var nv_a = function nv_e(nv_r){if (!nv_r)return("0.00");;var nv_n = Math.nv_round(nv_parseFloat(nv_r) * 100) / 100;var nv_t = nv_n.nv_toString().nv_split(".");if (nv_t.nv_length === 1){nv_n = nv_n.nv_toString() + ".00";return(nv_n)} else {if (nv_t[(1)].nv_length < 2){nv_n = nv_n.nv_toString() + "0"};return(nv_n)}};var nv_f = function nv_e(nv_r){return(nv_a(nv_c(nv_r)))};var nv_s = function nv_e(nv_r){if (nv_r - 10 < 0){return("cart-num-1")} else if (nv_r >= 10 && nv_r < 100){return("cart-num-2")} else if (nv_r >= 100 && nv_r < 1000){return("cart-num-3")} else {return("cart-num-more")}};var nv_g = function nv_e(nv_r){return(nv_r.nv_toString().nv_length)};var nv_m = function nv_e(nv_r,nv_n){if (nv_n)return(nv_r + ":" + nv_n + ";");;return("")};var nv_v = function nv_e(nv_r,nv_n){if (nv_n !== undefined && nv_n !== null){return(nv_r && (nv_r.nv_goodsElements && nv_r.nv_goodsElements.nv_priceColumnTags && nv_r.nv_goodsElements.nv_priceColumnTags.nv_length && nv_r.nv_goodsElements.nv_priceColumnTags[(0)].nv_text || nv_r.nv_newSellPrice && nv_r.nv_newSellPrice.nv_text || nv_r.nv_sellPrice))} else {return(nv_r.nv_newSellPrice && nv_r.nv_newSellPrice.nv_text || nv_r.nv_sellPrice)}};nv_module.nv_exports = ({"nv_slice":nv_e,"nv_sliceInteger":nv_r,"nv_sliceDecimal":nv_n,"nv_find":nv_u,"nv_cookbookItemSize":nv_o,"nv_formatMoney":nv_c,"nv_getTwoDecimal":nv_a,"nv_fen2yuan":nv_f,"nv_getCartClass":nv_s,"nv_getLength":nv_g,"nv_getPriceText":nv_t,"nv_removePriceTextSymbol":nv_i,"nv_style":nv_m,"nv_inclueds":nv_l,"nv_getPrice":nv_v,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/e2f8.wxml']={};
f_['./asyncPackages/standardLanding/e2f8.wxml']['mod'] =f_['./asyncPackages/standardLanding/61e8.wxs'] || nv_require("p_./asyncPackages/standardLanding/61e8.wxs");
f_['./asyncPackages/standardLanding/e2f8.wxml']['mod']();

f_['./asyncPackages/standardLanding/e789.wxml']={};
f_['./asyncPackages/standardLanding/e789.wxml']['tool'] =f_['./asyncPackages/standardLanding/c5aa.wxs'] || nv_require("p_./asyncPackages/standardLanding/c5aa.wxs");
f_['./asyncPackages/standardLanding/e789.wxml']['tool']();

f_['./asyncPackages/standardLanding/f7b8.wxml']={};
f_['./asyncPackages/standardLanding/f7b8.wxml']['tool'] =f_['./asyncPackages/standardLanding/f7b8.wxs'] || nv_require("p_./asyncPackages/standardLanding/f7b8.wxs");
f_['./asyncPackages/standardLanding/f7b8.wxml']['tool']();

f_['./asyncPackages/standardLanding/f7b8.wxs'] = nv_require("p_./asyncPackages/standardLanding/f7b8.wxs");
function np_26(){var nv_module={nv_exports:{}};var nv_r = function nv_r(nv_a){var nv_e = 640 / 750;var nv_v = 640 / 848;var nv_t = nv_a * nv_e;var nv_i = nv_t / nv_v;var nv_h = "width: " + nv_t + "px; height:" + nv_i + "px;";return(nv_h)};nv_module.nv_exports = ({"nv_matchDeviceSize":nv_r,});return nv_module.nv_exports;}

f_['./asyncPackages/standardLanding/f8fd.wxs'] = nv_require("p_./asyncPackages/standardLanding/f8fd.wxs");
function np_27(){var nv_module={nv_exports:{}};var nv_t = ({"nv_popContainer":"margin-top:-560rpx;position: relative;width: 528rpx;height: 385rpx;padding: 12rpx;display: flex;flex-direction: column;justify-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 528rpx;height: 180rpx;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 180rpx;height: 180rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 180rpx;width: 330rpx;margin-left: 18rpx;","nv_info_top":({"nv_style":"width: 100%;height: 80rpx;justify-content: flex-start","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;justify-content: flex-start;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_e = ({"nv_popContainer":"margin-top:-412rpx;width: 528rpx;padding: 12rpx;display: flex;flex-wrap: wrap;justify-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 100%;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_i = ({"nv_popContainer":"margin-top:-862rpx;width: 552rpx;height: 716rpx;display: flex;flex-wrap: wrap;justify-content: space-between;align-content: space-between;","nv_sku":({"nv_card":"width: 270rpx;height: 352rpx;flex-direction: column;align-items: center;justify-content: center;border-radius: 18rpx;","nv_img":({"nv_style":"width: 246rpx;height: 246rpx;border-radius: 18rpx;",}),"nv_info":({"nv_style":"height: 80rpx;width: 270rpx;padding: 6rpx 12rpx 8rpx 12rpx;","nv_info_top":({"nv_style":"width: 100%;margin-bottom: -4rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 26rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 36rpx;letter-spacing: 0;","nv_price_unit":"font-size: 24rpx;letter-spacing: 0;",}),}),}),});var nv_r = ({"nv_popContainer":"margin-top:-542rpx;","nv_sku":({"nv_card":"align-items: center;justify-content: center;width: 262rpx;height: 398rpx;transition: all 0.7s linear 0s;flex-direction: column;position: relative;","nv_img":({"nv_style":"width: 238rpx;height: 238rpx;",}),"nv_info":({"nv_style":"height: 133rpx;width: 238rpx;padding: 4rpx 12rpx 12rpx 12rpx;","nv_info_top":({"nv_style":"","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 28rpx;color: #121924;letter-spacing: 0;display: -webkit-box; overflow: hidden;-webkit-line-clamp: 2;-webkit-box-orient: vertical;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 38rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;",}),}),}),});var nv_n = ({"nv_popContainer":"margin-top:-658rpx;width: 528rpx;height: 492rpx;padding: 12rpx;display: flex;flex-wrap: wrap;justify-content: space-between;align-content: space-between;border-radius: 24rpx;background-color: #fff;","nv_sku":({"nv_card":"width: 168rpx;height: 240rpx;flex-direction: column;align-items: center;justify-content: center;margin-bottom: 12rpx;border-radius: 0 0 12rpx 12rpx;","nv_img":({"nv_style":"width: 168rpx;height: 168rpx;border-radius: 12rpx;",}),"nv_info":({"nv_style":"height: 74rpx;width: 168rpx;","nv_info_top":({"nv_style":"width: 168rpx;","nv_title":"font-weight: 500;font-family: PingFangSC-Medium;font-size: 24rpx;color: #121924;letter-spacing: 0;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;",}),"nv_info_bottom":({"nv_style":"flex-direction: row;align-items: center;","nv_price":"font-size: 28rpx;letter-spacing: 0;","nv_price_unit":"font-size: 26rpx;letter-spacing: 0;margin-right: 3rpx;",}),}),}),});nv_module.nv_exports = ({"nv_TWO":nv_t,"nv_THREE":nv_e,"nv_FOUR":nv_i,"nv_ANIMATION":nv_r,"nv_SIX":nv_n,});return nv_module.nv_exports;}

var x=['./asyncPackages/standardLanding/027c.wxml','./asyncPackages/standardLanding/0e8d.wxml','./7fa4.wxml','./asyncPackages/standardLanding/15b4.wxml','./asyncPackages/standardLanding/173c.wxml','./asyncPackages/standardLanding/1c93.wxml','./asyncPackages/standardLanding/25cf.wxml','./15b4.wxml','./1c93.wxml','./59e9.wxml','./597c.wxml','./027c.wxml','./asyncPackages/standardLanding/544b.wxml','./asyncPackages/standardLanding/597c.wxml','./asyncPackages/standardLanding/59e9.wxml','./asyncPackages/standardLanding/6497.wxml','./544b.wxml','./a7a9.wxml','./f993.wxml','./asyncPackages/standardLanding/7461.wxml','./asyncPackages/standardLanding/7fa4.wxml','./asyncPackages/standardLanding/8fea.wxml','./asyncPackages/standardLanding/9b0f.wxml','./asyncPackages/standardLanding/a7a9.wxml','./asyncPackages/standardLanding/aa0d.wxml','./9b0f.wxml','./asyncPackages/standardLanding/d3a8.wxml','./asyncPackages/standardLanding/ef63.wxml','./asyncPackages/standardLanding/f993.wxml'];d_[x[0]]={}
d_[x[0]]["bottomStickersRow"]=function(e,s,r,gg){
var z=gz$gwx43_1()
var b=x[0]+':bottomStickersRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/027c.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'aebi',['class',2,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'aebi',['class',8,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(xC,fE)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["sudoku"]=function(e,s,r,gg){
var z=gz$gwx43_2()
var b=x[1]+':sudoku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/0e8d.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,2,e,s,gg)
var oD=_gd(x[1],xC,e_,d_)
if(oD){
var fE=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[1],1,103)
var cF=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oH=_v()
_(cF,oH)
var cI=_oz(z,6,e,s,gg)
var oJ=_gd(x[1],cI,e_,d_)
if(oJ){
var lK=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[1],1,273)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
var aL=_v()
_(hG,aL)
var tM=function(bO,eN,oP,gg){
var oR=_v()
_(oP,oR)
var fS=_oz(z,11,bO,eN,gg)
var cT=_gd(x[1],fS,e_,d_)
if(cT){
var hU=_1z(z,10,bO,eN,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[1],1,664)
return oP
}
aL.wxXCkey=2
_2z(z,8,tM,e,s,gg,aL,'item','index','index')
}
hG.wxXCkey=1
_(r,cF)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["prizeItem"]=function(e,s,r,gg){
var z=gz$gwx43_2()
var b=x[1]+':prizeItem'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/0e8d.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,16,fE,oD,gg)
var oJ=_gd(x[1],cI,e_,d_)
if(oJ){
var lK=_1z(z,15,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[1],1,825)
return cF
}
oB.wxXCkey=2
_2z(z,13,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx43_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
d_[x[3]]["baseImage"]=function(e,s,r,gg){
var z=gz$gwx43_3()
var b=x[3]+':baseImage'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/15b4.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'aebi',['bindload',1,'class',1,'isBlockImg',2,'lazyLoad',3,'src',4,'style',5,'styleStr',6,'webpConf',7],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx43_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["dropItem"]=function(e,s,r,gg){
var z=gz$gwx43_4()
var b=x[4]+':dropItem'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/173c.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oB,oD)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(fE,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
if(_oz(z,9,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx43_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["skuTitleCol3"]=function(e,s,r,gg){
var z=gz$gwx43_5()
var b=x[5]+':skuTitleCol3'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/1c93.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,6,cF,fE,gg)){cI.wxVkey=1
var oJ=_mz(z,'aebi',['class',7,'customClass',1,'mode',2,'src',3,'styleStr',4,'webpConf',5],[],cF,fE,gg)
_(cI,oJ)
}
cI.wxXCkey=1
cI.wxXCkey=3
return hG
}
xC.wxXCkey=4
_2z(z,4,oD,e,s,gg,xC,'titleIcon','titleIconIndex','*this')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx43_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_6()
var b=x[6]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/25cf.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[6],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[6],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[6],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[6],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[6],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[6],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var oV=_v()
_(cT,oV)
var cW=_oz(z,20,e,s,gg)
var oX=_gd(x[6],cW,e_,d_)
if(oX){
var lY=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[6],1,1084)
}
var hU=_v()
_(fS,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var aZ=_v()
_(hU,aZ)
var t1=_oz(z,23,e,s,gg)
var e2=_gd(x[6],t1,e_,d_)
if(e2){
var b3=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[6],1,1313)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx43_6()
var oH=e_[x[6]].i
_ai(oH,x[7],e_,x[6],1,1)
_ai(oH,x[8],e_,x[6],1,28)
_ai(oH,x[9],e_,x[6],1,55)
_ai(oH,x[10],e_,x[6],1,82)
_ai(oH,x[11],e_,x[6],1,109)
oH.pop()
oH.pop()
oH.pop()
oH.pop()
oH.pop()
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[12]]={}
d_[x[12]]["skuTitleRow"]=function(e,s,r,gg){
var z=gz$gwx43_7()
var b=x[12]+':skuTitleRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/544b.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,8,oH,hG,gg)){lK.wxVkey=1
var aL=_mz(z,'aebi',['class',9,'customClass',1,'mode',2,'src',3,'styleStr',4,'webpConf',5],[],oH,hG,gg)
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return cI
}
fE.wxXCkey=4
_2z(z,6,cF,e,s,gg,fE,'titleIcon','titleIconIndex','*this')
}
var oD=_v()
_(oB,oD)
if(_oz(z,15,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx43_7()
return r
}
e_[x[12]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["floatTagsRow"]=function(e,s,r,gg){
var z=gz$gwx43_8()
var b=x[13]+':floatTagsRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/597c.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fE=_mz(z,'aebi',['class',3,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,11,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx43_8()
return r
}
e_[x[13]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
d_[x[14]]["sellPriceCol3"]=function(e,s,r,gg){
var z=gz$gwx43_9()
var b=x[14]+':sellPriceCol3'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/59e9.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx43_9()
return r
}
e_[x[14]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_10()
var b=x[15]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/6497.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[15],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[15],1,413)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[15],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[15],1,669)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[15],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[15],1,778)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var hU=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,20,e,s,gg)){oV.wxVkey=1
var oX=_v()
_(oV,oX)
var lY=_oz(z,22,e,s,gg)
var aZ=_gd(x[15],lY,e_,d_)
if(aZ){
var t1=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[15],1,1111)
}
var cW=_v()
_(hU,cW)
if(_oz(z,23,e,s,gg)){cW.wxVkey=1
var e2=_v()
_(cW,e2)
var b3=_oz(z,25,e,s,gg)
var o4=_gd(x[15],b3,e_,d_)
if(o4){
var x5=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[15],1,1263)
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,26,e,s,gg)){cT.wxVkey=1
var o6=_v()
_(cT,o6)
var f7=_oz(z,28,e,s,gg)
var c8=_gd(x[15],f7,e_,d_)
if(c8){
var h9=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[15],1,1537)
}
cT.wxXCkey=1
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx43_10()
var tM=e_[x[15]].i
_ai(tM,x[7],e_,x[15],1,1)
_ai(tM,x[8],e_,x[15],1,28)
_ai(tM,x[16],e_,x[15],1,55)
_ai(tM,x[17],e_,x[15],1,82)
_ai(tM,x[10],e_,x[15],1,109)
_ai(tM,x[18],e_,x[15],1,136)
tM.pop()
tM.pop()
tM.pop()
tM.pop()
tM.pop()
tM.pop()
return r
}
e_[x[15]]={f:m9,j:[],i:[],ti:[x[7],x[8],x[16],x[17],x[10],x[18]],ic:[]}
d_[x[19]]={}
d_[x[19]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_11()
var b=x[19]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7461.wxml"],"",1)
if(p_[b]){_wl(b,x[19]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[19],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[19],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[19],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[19],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[19],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[19],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var oV=_v()
_(cT,oV)
var cW=_oz(z,20,e,s,gg)
var oX=_gd(x[19],cW,e_,d_)
if(oX){
var lY=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[19],1,1084)
}
var hU=_v()
_(fS,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var aZ=_v()
_(hU,aZ)
var t1=_oz(z,23,e,s,gg)
var e2=_gd(x[19],t1,e_,d_)
if(e2){
var b3=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[19],1,1313)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx43_11()
var bO=e_[x[19]].i
_ai(bO,x[7],e_,x[19],1,1)
_ai(bO,x[8],e_,x[19],1,28)
_ai(bO,x[9],e_,x[19],1,55)
_ai(bO,x[10],e_,x[19],1,82)
_ai(bO,x[11],e_,x[19],1,109)
bO.pop()
bO.pop()
bO.pop()
bO.pop()
bO.pop()
return r
}
e_[x[19]]={f:m10,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[20]]={}
d_[x[20]]["img"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':img'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'aebi',['bindload',2,'bindtap',1,'class',2,'customPlaceholder',3,'data-Opt',4,'isBlockImg',5,'pbgColor',6,'src',7,'style',8,'webpConf',9],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[20]]["text"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':text'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[20]]["view"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':view'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',14,'class',1,'style',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,17,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,21,hG,cF,gg)
var aL=_gd(x[20],lK,e_,d_)
if(aL){
var tM=_1z(z,20,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[20],1,1332)
return oH
}
oD.wxXCkey=2
_2z(z,18,fE,e,s,gg,oD,'item','index','index')
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[20]]["countDown"]=function(e,s,r,gg){
var z=gz$gwx43_12()
var b=x[20]+':countDown'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/7fa4.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_mz(z,'ejff',['backGroudColor',23,'customerClassDot',1,'customerClassNum',2,'endTime',3,'isUseEndSeconds',4,'scene',5,'textColor',6],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx43_12()
return r
}
e_[x[20]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_13()
var b=x[21]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/8fea.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[21],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[21],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[21],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[21],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[21],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[21],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var oV=_v()
_(cT,oV)
var cW=_oz(z,20,e,s,gg)
var oX=_gd(x[21],cW,e_,d_)
if(oX){
var lY=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[21],1,1084)
}
var hU=_v()
_(fS,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var aZ=_v()
_(hU,aZ)
var t1=_oz(z,23,e,s,gg)
var e2=_gd(x[21],t1,e_,d_)
if(e2){
var b3=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[21],1,1313)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx43_13()
var oR=e_[x[21]].i
_ai(oR,x[7],e_,x[21],1,1)
_ai(oR,x[8],e_,x[21],1,28)
_ai(oR,x[9],e_,x[21],1,55)
_ai(oR,x[10],e_,x[21],1,82)
_ai(oR,x[11],e_,x[21],1,109)
oR.pop()
oR.pop()
oR.pop()
oR.pop()
oR.pop()
return r
}
e_[x[21]]={f:m12,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[22]]={}
d_[x[22]]["skuTitleRow"]=function(e,s,r,gg){
var z=gz$gwx43_14()
var b=x[22]+':skuTitleRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/9b0f.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,8,oH,hG,gg)){lK.wxVkey=1
var aL=_mz(z,'aebi',['class',9,'customClass',1,'mode',2,'src',3,'styleStr',4,'webpConf',5],[],oH,hG,gg)
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return cI
}
fE.wxXCkey=4
_2z(z,6,cF,e,s,gg,fE,'titleIcon','titleIconIndex','*this')
}
var oD=_v()
_(oB,oD)
if(_oz(z,15,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx43_14()
return r
}
e_[x[22]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
d_[x[23]]["sellPriceCol3"]=function(e,s,r,gg){
var z=gz$gwx43_15()
var b=x[23]+':sellPriceCol3'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/a7a9.wxml"],"",1)
if(p_[b]){_wl(b,x[23]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx43_15()
return r
}
e_[x[23]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
d_[x[24]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_16()
var b=x[24]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/aa0d.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[24],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[24],1,413)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[24],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[24],1,669)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[24],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[24],1,778)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var oV=_v()
_(cT,oV)
var cW=_oz(z,20,e,s,gg)
var oX=_gd(x[24],cW,e_,d_)
if(oX){
var lY=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[24],1,1111)
}
var hU=_v()
_(fS,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var aZ=_v()
_(hU,aZ)
var t1=_oz(z,23,e,s,gg)
var e2=_gd(x[24],t1,e_,d_)
if(e2){
var b3=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[24],1,1376)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx43_16()
var oV=e_[x[24]].i
_ai(oV,x[7],e_,x[24],1,1)
_ai(oV,x[8],e_,x[24],1,28)
_ai(oV,x[25],e_,x[24],1,55)
_ai(oV,x[9],e_,x[24],1,82)
_ai(oV,x[10],e_,x[24],1,109)
_ai(oV,x[11],e_,x[24],1,136)
oV.pop()
oV.pop()
oV.pop()
oV.pop()
oV.pop()
oV.pop()
return r
}
e_[x[24]]={f:m15,j:[],i:[],ti:[x[7],x[8],x[25],x[9],x[10],x[11]],ic:[]}
d_[x[26]]={}
d_[x[26]]["skuCard"]=function(e,s,r,gg){
var z=gz$gwx43_17()
var b=x[26]+':skuCard'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d3a8.wxml"],"",1)
if(p_[b]){_wl(b,x[26]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-idx',2,'style',3],[],e,s,gg)
var xC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[26],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[26],1,386)
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[26],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[26],1,642)
}
var cF=_v()
_(xC,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,15,e,s,gg)
var xQ=_gd(x[26],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[26],1,751)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
var fS=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
var oV=_v()
_(cT,oV)
var cW=_oz(z,20,e,s,gg)
var oX=_gd(x[26],cW,e_,d_)
if(oX){
var lY=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[26],1,1084)
}
var hU=_v()
_(fS,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var aZ=_v()
_(hU,aZ)
var t1=_oz(z,23,e,s,gg)
var e2=_gd(x[26],t1,e_,d_)
if(e2){
var b3=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[26],1,1313)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(oB,fS)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx43_17()
var oX=e_[x[26]].i
_ai(oX,x[7],e_,x[26],1,1)
_ai(oX,x[8],e_,x[26],1,28)
_ai(oX,x[9],e_,x[26],1,55)
_ai(oX,x[10],e_,x[26],1,82)
_ai(oX,x[11],e_,x[26],1,109)
oX.pop()
oX.pop()
oX.pop()
oX.pop()
oX.pop()
return r
}
e_[x[26]]={f:m16,j:[],i:[],ti:[x[7],x[8],x[9],x[10],x[11]],ic:[]}
d_[x[27]]={}
d_[x[27]]["turnTable"]=function(e,s,r,gg){
var z=gz$gwx43_18()
var b=x[27]+':turnTable'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/ef63.wxml"],"",1)
if(p_[b]){_wl(b,x[27]);return}
p_[b]=true
try{
var xC=_v()
_(r,xC)
var oD=_oz(z,2,e,s,gg)
var fE=_gd(x[27],oD,e_,d_)
if(fE){
var cF=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[27],1,67)
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
var hG=_mz(z,'view',['class',4,'data-id',1,'style',2],[],e,s,gg)
var cI=_v()
_(hG,cI)
var oJ=_oz(z,8,e,s,gg)
var lK=_gd(x[27],oJ,e_,d_)
if(lK){
var aL=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[27],1,476)
var oH=_v()
_(hG,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
var tM=_v()
_(oH,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
var cT=_oz(z,12,oP,bO,gg)
var hU=_gd(x[27],cT,e_,d_)
if(hU){
var oV=_1z(z,11,oP,bO,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[27],1,726)
return xQ
}
tM.wxXCkey=2
_2z(z,10,eN,e,s,gg,tM,'item','index','')
}
oH.wxXCkey=1
_(oB,hG)
}
var cW=_v()
_(r,cW)
var oX=_oz(z,14,e,s,gg)
var lY=_gd(x[27],oX,e_,d_)
if(lY){
var aZ=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[27],1,823)
var t1=_v()
_(r,t1)
var e2=_oz(z,16,e,s,gg)
var b3=_gd(x[27],e2,e_,d_)
if(b3){
var o4=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[27],1,867)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[27]]["turnTablePrizeItem"]=function(e,s,r,gg){
var z=gz$gwx43_18()
var b=x[27]+':turnTablePrizeItem'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/ef63.wxml"],"",1)
if(p_[b]){_wl(b,x[27]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,20,fE,oD,gg)
var oJ=_gd(x[27],cI,e_,d_)
if(oJ){
var lK=_1z(z,19,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[27],1,1052)
return cF
}
oB.wxXCkey=2
_2z(z,18,xC,e,s,gg,oB,'item','index','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m17=function(e,s,r,gg){
var z=gz$gwx43_18()
var aZ=e_[x[27]].i
_ai(aZ,x[2],e_,x[27],1,1)
aZ.pop()
return r
}
e_[x[27]]={f:m17,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[28]]={}
d_[x[28]]["bottomStickersRow"]=function(e,s,r,gg){
var z=gz$gwx43_19()
var b=x[28]+':bottomStickersRow'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/f993.wxml"],"",1)
if(p_[b]){_wl(b,x[28]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'aebi',['class',2,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'aebi',['class',8,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(xC,fE)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m18=function(e,s,r,gg){
var z=gz$gwx43_19()
return r
}
e_[x[28]]={f:m18,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/027c.wxml'] = [$gwx43, './asyncPackages/standardLanding/027c.wxml'];else __wxAppCode__['asyncPackages/standardLanding/027c.wxml'] = $gwx43( './asyncPackages/standardLanding/027c.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0e8d.wxml'] = [$gwx43, './asyncPackages/standardLanding/0e8d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0e8d.wxml'] = $gwx43( './asyncPackages/standardLanding/0e8d.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/15b4.wxml'] = [$gwx43, './asyncPackages/standardLanding/15b4.wxml'];else __wxAppCode__['asyncPackages/standardLanding/15b4.wxml'] = $gwx43( './asyncPackages/standardLanding/15b4.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/173c.wxml'] = [$gwx43, './asyncPackages/standardLanding/173c.wxml'];else __wxAppCode__['asyncPackages/standardLanding/173c.wxml'] = $gwx43( './asyncPackages/standardLanding/173c.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/1c93.wxml'] = [$gwx43, './asyncPackages/standardLanding/1c93.wxml'];else __wxAppCode__['asyncPackages/standardLanding/1c93.wxml'] = $gwx43( './asyncPackages/standardLanding/1c93.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/25cf.wxml'] = [$gwx43, './asyncPackages/standardLanding/25cf.wxml'];else __wxAppCode__['asyncPackages/standardLanding/25cf.wxml'] = $gwx43( './asyncPackages/standardLanding/25cf.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/544b.wxml'] = [$gwx43, './asyncPackages/standardLanding/544b.wxml'];else __wxAppCode__['asyncPackages/standardLanding/544b.wxml'] = $gwx43( './asyncPackages/standardLanding/544b.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/597c.wxml'] = [$gwx43, './asyncPackages/standardLanding/597c.wxml'];else __wxAppCode__['asyncPackages/standardLanding/597c.wxml'] = $gwx43( './asyncPackages/standardLanding/597c.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/59e9.wxml'] = [$gwx43, './asyncPackages/standardLanding/59e9.wxml'];else __wxAppCode__['asyncPackages/standardLanding/59e9.wxml'] = $gwx43( './asyncPackages/standardLanding/59e9.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/6497.wxml'] = [$gwx43, './asyncPackages/standardLanding/6497.wxml'];else __wxAppCode__['asyncPackages/standardLanding/6497.wxml'] = $gwx43( './asyncPackages/standardLanding/6497.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/7461.wxml'] = [$gwx43, './asyncPackages/standardLanding/7461.wxml'];else __wxAppCode__['asyncPackages/standardLanding/7461.wxml'] = $gwx43( './asyncPackages/standardLanding/7461.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/7fa4.wxml'] = [$gwx43, './asyncPackages/standardLanding/7fa4.wxml'];else __wxAppCode__['asyncPackages/standardLanding/7fa4.wxml'] = $gwx43( './asyncPackages/standardLanding/7fa4.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8fea.wxml'] = [$gwx43, './asyncPackages/standardLanding/8fea.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8fea.wxml'] = $gwx43( './asyncPackages/standardLanding/8fea.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9b0f.wxml'] = [$gwx43, './asyncPackages/standardLanding/9b0f.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9b0f.wxml'] = $gwx43( './asyncPackages/standardLanding/9b0f.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/a7a9.wxml'] = [$gwx43, './asyncPackages/standardLanding/a7a9.wxml'];else __wxAppCode__['asyncPackages/standardLanding/a7a9.wxml'] = $gwx43( './asyncPackages/standardLanding/a7a9.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/aa0d.wxml'] = [$gwx43, './asyncPackages/standardLanding/aa0d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/aa0d.wxml'] = $gwx43( './asyncPackages/standardLanding/aa0d.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d3a8.wxml'] = [$gwx43, './asyncPackages/standardLanding/d3a8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d3a8.wxml'] = $gwx43( './asyncPackages/standardLanding/d3a8.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/ef63.wxml'] = [$gwx43, './asyncPackages/standardLanding/ef63.wxml'];else __wxAppCode__['asyncPackages/standardLanding/ef63.wxml'] = $gwx43( './asyncPackages/standardLanding/ef63.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/f993.wxml'] = [$gwx43, './asyncPackages/standardLanding/f993.wxml'];else __wxAppCode__['asyncPackages/standardLanding/f993.wxml'] = $gwx43( './asyncPackages/standardLanding/f993.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/008d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t;exports.__esModule=!0,exports.themeBgType=exports.tabInBgImgHeight=exports.searchBgStyle=exports.searchBgEndStyle=exports.preReachBottomHeight=exports.pageName=exports.pageCid=exports.nullLxNumber=exports.firstLimit=exports.defaultTitleColor=exports.defaultHeader=exports.SEASON_CARD_HEIGHT=exports.RequestType=exports.ModelType=exports.LIMIT=exports.FIRST_LIMIT=exports.DEFAULT_SHARE_IMG=exports.DEFAULT_BACKGROUND=void 0,(t=e||(exports.RequestType=e={}))[t.FirstPaint=0]="FirstPaint",t[t.More=1]="More",exports.DEFAULT_SHARE_IMG="https://p0.meituan.net/travelcube/03bda6e5bbcc16ab8ce18d939ddb94a5252500.png",exports.DEFAULT_BACKGROUND="https://p0.meituan.net/groceryimages/48acaa70cc1421f099bf1892255e0e1461865.png",exports.pageCid="c_youxuan_fhvkf7ck",exports.pageName="season";var r,o,s,p,a=exports.SEASON_CARD_HEIGHT=310,x=(exports.FIRST_LIMIT=6,exports.firstLimit=6);exports.nullLxNumber=-999,exports.searchBgStyle="rgba(calc(255 - var(--scroll-header-progress)*10), calc(255 - var(--scroll-header-progress)*9), calc(255 - var(--scroll-header-progress)*8), 1);",exports.searchBgEndStyle="rgba(245,246,247,1);",exports.defaultTitleColor="color: rgba(0,0,0,1);",(o=r||(exports.ModelType=r={}))[o.MAIN=5]="MAIN",o[o.THEME=6]="THEME",o[o.FESTIVAL=7]="FESTIVAL",o[o.SEASON=8]="SEASON",exports.defaultHeader={headTitle:"时令上新",height:704,headColor:"#ffffff",hideBackBtn:!1},(p=s||(exports.themeBgType=s={})).IMG="1",p.GIF="2",p.VIDEO="3",exports.tabInBgImgHeight=220,exports.preReachBottomHeight=a*x,exports.LIMIT=9;
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/008d.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/0748.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,i=t().yx_req("./1838.js");exports.__esModule=!0;var e=i(require("./eea4.js")),a=t().yx_req("./5c4b.js"),r={0:1,1:3,2:5,3:7},s={0:0,1:2,2:4,3:6},n=0,c=30,o=0;function p(t){return"https://p1.meituan.net/mallimgs/"+(t?"0a49c04c7d036eeb887e6f4c48fbd04813299":"525d38a3cd443c7e06d772c73e05f09213149")+".png"}var d=[{activeIndex:0,isbtn:!1,priceArr:-1,faceimg:!0,img:p(!0)},{activeIndex:1,isbtn:!1,priceArr:0,faceimg:!1,img:p(!1)},{activeIndex:2,isbtn:!1,priceArr:-1,faceimg:!0,img:p(!0)},{activeIndex:7,isbtn:!1,priceArr:3,faceimg:!1,img:p(!1)},{isbtn:!0},{activeIndex:3,isbtn:!1,priceArr:1,faceimg:!1,img:p(!1)},{activeIndex:6,isbtn:!1,priceArr:-1,faceimg:!0,img:p(!0)},{activeIndex:5,isbtn:!1,priceArr:2,faceimg:!1,img:p(!1)},{activeIndex:4,isbtn:!1,priceArr:-1,faceimg:!0,img:p(!0)}];exports.default=new function(){this.methods={onPopDataChange:function(t){"FREE_ORDER"!==(null==t?void 0:t.activityName)?(this.randomPriceList(),(0,a.dispatchShowLxData)(this,e.default)):this.randomResult()},popFinish:function(){this.data.isPopupFlow?this.triggerEvent("popupAction",{type:a.PopupFlowAction.Finish}):this.triggerEvent("popFinish")},closePop:function(){this.setData({show:!1})},draw:function(){if(this.click)return!1;this.click=!0,this.speed=100,this.setData({isbtn:!0}),this.roll()},roll:function(){var t=this;o+=1,this.setData({activeIndex:this.data.activeIndex>=7?0:this.data.activeIndex+1}),o>60&&this.data.activeIndex===this.prizeId?(clearTimeout(this.timer),n=0,o=0,this.click=!1,setTimeout((function(){t.data.isPopupFlow?(0,a.dispatchActiveClickActions)(t,e.default):(t.closePop(),t.triggerEvent("activeClick",t.prizeItem))}),500)):(o<50?c-=20:50===o?n=8*Math.random()|0:o>60&&(0===n&&7===this.data.activeIndex||n===this.data.activeIndex+1)?c+=90:c+=30,c<30&&(c=30),this.timer=setTimeout(this.roll.bind(this),c))},randomPriceList:function(){var t=this.data.popData.awards;if(t){var i=null==t?void 0:t.slice(0,4),e=i.map((function(t){return t.value.text})),a=[];this.randomNum=Math.floor(4*Math.random());var n=i.findIndex((function(t){return t.valid}));-1===n?this.prizeId=s[this.randomNum]:(this.prizeItem=i[n],this.prizeId=r[n]);for(var c=0;c<4;c++)a[c]=e[c];this.setData({priceArr:a})}},randomResult:function(){var t=this.data.popData.awards||this.data.popData.priceList;if(!t)return!1;t.sort((function(){return Math.random()-.5}));var i=t.findIndex((function(t){return t.valid})),e=t.map((function(t){return t.value.text}));if(this.setData({priceValueList:e}),i>-1)this.prizeId=r[i];else{var a=Math.floor(4*Math.random());this.prizeId=[2,4,6,8][a]}}},this.data={activeIndex:-1,drawData:d},this.isNewUser=!1,this.receivedRight=!1,this.click=!1,this.timer=null,this.randomNum=0,this.speed=100,this.prizeId=-1,this.prizeItem=null,this.properties={show:{type:Boolean},popData:{type:Object,observer:function(t){this.onPopDataChange(t)}},isPopupFlow:{type:Boolean,value:!1},popupType:Number,popupData:Object,popupIndex:Number}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/0748.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/07b9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.getQuestionList=r;var s=t(e().yx_req("./8e21.js")),i=e().yx_req("./009f.js"),o=e().yx_req("./a47a.js");function r(e,t,r,a){void 0===r&&(r={}),void 0===a&&(a={});var u=e.skuId,d=r,n=d.limit,f=void 0===n?10:n,p=d.offset,q=void 0===p?0:p,l=d.firstRequest,v=void 0===l||l,x=d.isRoutePrefetchNew,c=void 0===x?{}:x;return function(e,t){return(0,i.post)({url:"/core/qa/quesiton/list",params:e,body:{},setting:{domain:(0,o.getExhibitionDomain)()}})}((0,s.default)({skuId:+u,limit:f,offset:q,firstRequest:v},c))}exports.default={pagePath:"/subPackages/standardLanding/pages/questionList/index",callback:r};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/07b9.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/0a89.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./1838.js");exports.__esModule=!0;var r=t(e().yx_req("./8e21.js")),n=t(e().yx_req("./fb52.js")),o=e().yx_req("./2ed2.js"),a="[popup][creater]",i=function(){for(var e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],t="",r=0;r<32;r++)t+=e[parseInt(61*Math.random(),10)];return t};function u(e){var t,r=0;return t=e,Array.isArray(t)&&e.forEach((function(e){"img"===(null==e?void 0:e.type)?r+=1:r+=u(e)})),function(e){return"[object Object]"===Object.prototype.toString.call(e)}(e)&&Object.keys(e).map((function(t){return e[t]})).forEach((function(e){"img"===(null==e?void 0:e.type)?r+=1:r+=u(e)})),r}exports.PopCreater={createRender:function(){o.log.info(a+"createRender");for(var e=arguments.length,t=new Array(e),r=0;r<e;r++)t[r]=arguments[r];var i={itemList:(0,n.default)(t.filter((function(e){return e.type})))},c=u(i);return i.imageNub=c,i},createImg:function(e){var t={id:i(),type:"img",size:{width:0,height:0},position:{x:0,y:0},url:"",mode:"scaleToFill",tapEvent:"noEvent"};return o.log.info(a+"createImg",(0,r.default)({},t,e)),(0,r.default)({},t,e)},createText:function(e){var t={id:i(),type:"text",textClass:"",tapEvent:"noEvent",fontsize:28,color:"black",position:{x:0,y:0},size:{}};return o.log.info(a+"createText",(0,r.default)({},t,e)),(0,r.default)({},t,e)},createView:function(e){var t={id:i(),type:"view",tapEvent:"noEvent",mode:"center",size:{width:0,height:0},position:{x:0,y:0},style:{borderRadius:0,backgroundColor:"",margin:"",padding:""}};return o.log.info(a+"createView",(0,r.default)({},t,e)),(0,r.default)({},t,e)},createCountDown:function(e){var t={id:i(),type:"countDown"};return o.log.info(a+"createCountDown",(0,r.default)({},t,e)),(0,r.default)({},t,e)},createSku:function(e){var t={id:i(),type:"sku",tapEvent:"noEvent",size:{width:0,height:0},position:{x:0,y:0}};return o.log.info(a+"createText",(0,r.default)({},t,e)),(0,r.default)({},t,e)},createTurnTable:function(e){var t={id:i(),type:"turnTable"};return o.log.info(a+"createTurnTable",(0,r.default)({},t,e)),(0,r.default)({},t,e)},createSudoku:function(e){var t={id:i(),type:"sudoku"};return o.log.info(a+"createSudoku",(0,r.default)({},t,e)),(0,r.default)({},t,e)}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/0a89.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/0dec.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var p=require("./1a16.js");e(),exports.springFestivalShake=new p.PopLogic({popupType:10,name:"春节摇一摇",atcionList:[{name:"春节摇一摇",showPop:function(e){this.popupController.OnePicPop(e)},activeClick:function(e,p){this.popupController.goLandingPage(p.jumpUrl)}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/0dec.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/0e73.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.doFreeOrderTask=function(o){var e=o.riskParams,t=o.awardInfoReq,p=t.activityId,i=t.activityType;return(0,r.post)({url:"/homepage/coupon/v3/"+(o.poiIdStr||o.poiId)+"/fetchFreeOrderJob/v2",params:{activityId:p,activityType:i},body:e})},exports.doNewCustomerDraw=function(o){return(0,r.post)({url:"/homepage/popup/poi/"+(o.poiIdStr||o.poiId)+"/won/prize",body:o})},exports.doRatioRefund=function(o){return(0,r.post)({url:"/homepage/popup/poi/"+(o.poiIdStr||o.poiId)+"/won/refund/prize",body:o})},exports.doSelectGoods=function(o){return(0,r.post)({url:"/homepage/popup/poi/"+(o.poiIdStr||o.poiId)+"/won/good-select/prize",body:o})},exports.getUserRights=function(o){return void 0===o&&(o={}),(0,r.get)({url:"/homepage/popup/poi/"+(o.poiIdStr||o.poiId)+"/popup/user/rights",params:o})},exports.reportCouponStatus=function(o){return void 0===o&&(o={}),(0,r.post)({url:"/activity/interact/allquota/takeReward",body:o,setting:{domain:e.requestUrl}})};var r=o().yx_req("./009f.js"),e=o().yx_req("./a47a.js");
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/0e73.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/117f.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp;exports.__esModule=!0;var i=require("./1a16.js"),l=t();exports.activityPopup=new i.PopLogic({popupType:8,name:"活动弹窗",atcionList:[{name:"活动弹窗-单张大图弹窗",showPop:function(t){var i,o,a;null==l||null==(i=l.$lxLog)||i.mv("b_youxuan_6m50z98c_mv",{activity_id:(null==(o=this.popData)?void 0:o.popupId)||0,activity_name:(null==(a=this.popData)?void 0:a.popupName)||"",button_name:(null==t?void 0:t.materialButton)||"",sub_title:(null==t?void 0:t.materialSubTitle)||"",module_title:(null==t?void 0:t.materialMainTitle)||""}),this.popupController.OnePicPop(t)},activeClick:function(t,i){var o,a,u;null==l||null==(o=l.$lxLog)||o.mc("b_youxuan_6m50z98c_mc",{activity_id:(null==(a=this.popData)?void 0:a.popupId)||0,activity_name:(null==(u=this.popData)?void 0:u.popupName)||"",button_name:(null==i?void 0:i.materialButton)||"",sub_title:(null==i?void 0:i.materialSubTitle)||"",module_title:(null==i?void 0:i.materialMainTitle)||""}),this.popupController.goLandingPage(i.jumpUrl)}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/117f.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/12c0.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,n=o().yx_req("./1838.js");exports.__esModule=!0,exports.getLxParams=s,exports.getNewCouponLxParams=void 0;var u=n(o().yx_req("./8e21.js")),t={1:"未使用",2:"已使用",3:"已失效"},i={1:"已领取",2:"待领取"},l={0:"满减券",1:"折扣券",2:"直减券"},e=2;function d(o){if(o&&o.couponGoodInfoList&&o.couponGoodInfoList.length)return o.couponGoodInfoList.map((function(o){return o.skuId}))}function p(o){return null!=o&&o.activityId?null==o?void 0:o.activityId:null!=o&&o.lotteryAssignId?null==o||null==(n=o.lotteryAssignId)||null==(u=n.split("_"))?void 0:u[1]:void 0;var n,u}function s(o,n){var u=p(o);return{tab_name:t[null==o?void 0:o.status]||"-999",activity_id:u||"-999",activity_name:(null==o?void 0:o.name)||u||"-999",button_name:(null==o?void 0:o.btnLabel)||"-999",coupon_id:(null==o?void 0:o.couponId)||"-999",coupon_code:(null==o?void 0:o.couponCode)||"-999",issue_id:(null==o?void 0:o.issueIdentification)||"-999",coupon_activity_id:u||"-999",coupon_index:n,coupon_sub_type:(null==o?void 0:o.typeDesc)||"-999",coupon_type:(null==o?void 0:o.platformType)===e?"商家":"平台"}}exports.getNewCouponLxParams=function(o,n,t){var c;return(0,u.default)({module_name:o||"-999",coupon_name:(null==n?void 0:n.title)||"-999",coupon_id:(null==n?void 0:n.couponId)||"-999",coupon_code:(null==n?void 0:n.couponCode)||"-999",coupon_activity_id:p(n)||"-999",coupon_status:i[null==n?void 0:n.status]||"-999",coupon_valid_status:(null==n?void 0:n.valid)||!1,coupon_investor:null!=n&&n.platformTypeDesc||(null==n?void 0:n.platformType)===e?"商家券":"平台券"},s(n,t),{coupon_type:l[null==n?void 0:n.reducePriceType]||"-999",sku_num:(null==n||null==(c=n.couponGoodInfoList)?void 0:c.length)||"-999",sku_list:d(n)||"-999",page_from:(null==n?void 0:n.page_from)||"-999"})};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/12c0.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/1a16.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("./_api.js").qw.getApp,p=i().yx_req("./1838.js");exports.__esModule=!0;var t=p(i().yx_req("./8e21.js")),o=i().yx_req("./2ed2.js"),e=require("./d61a.js"),n=require("./0a89.js");exports.PopCreater=n.PopCreater;var s=i(),l="[popup][logic]";exports.PopLogic=function(){function i(i){this.popIndex=0,this.popupType=(null==i?void 0:i.popupType)||0,this.name=(null==i?void 0:i.name)||"未定义弹窗逻辑",this.errorToastText="抱歉，活动太火爆，领取失败",this.atcionList=(null==i?void 0:i.atcionList)||[],this.notNeedLogin=(null==i?void 0:i.notNeedLogin)||!1,null!=i&&i.popFinish&&(this.popFinish=null==i?void 0:i.popFinish),null!=i&&i.willGoLandPage&&(this.willGoLandPage=null==i?void 0:i.willGoLandPage)}var p=i.prototype;return p.startPop=function(i,p){var t;void 0===p&&(p={}),this.popIndex=0,this.popData=i,this.sceneId=null==i?void 0:i.sceneId,this.popupId=null==i?void 0:i.popupId,this.popupName=null==i?void 0:i.popupName,this.trafficTrackInfo=null==i?void 0:i.trafficTrackInfo,this.showPop(p),this.name||o.log.error(l+"没有设置弹窗名称!",this),null==s||null==(t=s.$lxLog)||t.mv(e.LX_BIDS_POPUPS.POP_START,{toast_name:this.name||"-999",popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||""})},p.showPop=function(i){var p,n,a=(null==(p=this.atcionList)||null==(n=p[this.popIndex])?void 0:n.name)||"未定义子弹窗名称";a||o.log.error(l+"没有设置子弹窗名称!",this);var u=this.trafficTrackInfo||{},h=u.trafficType,r=u.trafficStrategy;if(this.popData.popupBlocked)o.log.info("<popupSender>登录刷新异常"),this.popData.popupBlocked=!1,this.popupController.toast(this.errorToastText),this.popFinish();else{var d,c,_,m;null==s||null==(d=s.$lxLog)||d.mv(e.LX_BIDS_POPUPS.POP_SHOW,{toast_name:a,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||"",traffic_strategy_name:r||"",moudle_trace_type:h||-999}),o.log.info(l+"showPop",this.name,a);var P=null==(c=this.atcionList)||null==(_=c[this.popIndex])||null==(m=_.showPop)?void 0:m.bind(this);P&&P((0,t.default)({},this.popData[this.popIndex],i))}},p.popShown=function(i){var p,e,n,s,a,u=(null==(p=this.atcionList)||null==(e=p[this.popIndex])?void 0:e.name)||"未定义子弹窗名称";o.log.info(l+"popShown",this.name,u);var h=null==(n=this.atcionList)||null==(s=n[this.popIndex])||null==(a=s.onShow)?void 0:a.bind(this);h&&h(i,(0,t.default)({},this.popData[this.popIndex]))},p.activeClick=function(i,p){var n,a,u,h,r,d;void 0===p&&(p={});var c=(null==(n=this.atcionList)||null==(a=n[this.popIndex])?void 0:a.name)||"未定义子弹窗名称";c||o.log.error(l+"没有设置子弹窗名称!",this);var _=this.trafficTrackInfo||{},m=_.trafficType,P=_.trafficStrategy;null==s||null==(u=s.$lxLog)||u.mc(e.LX_BIDS_POPUPS.POP_CLICK,{toast_name:c,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||"",traffic_strategy_name:P||"",moudle_trace_type:m||-999}),o.log.info(l+"activeClick",this.name,c);var I=null==(h=this.atcionList)||null==(r=h[this.popIndex])||null==(d=r.activeClick)?void 0:d.bind(this);I&&I(i,(0,t.default)({},this.popData[this.popIndex],null==i?void 0:i.detail,p))},p.nextPop=function(i,p){var t,n,a,u;void 0===p&&(p=!0),this.name||o.log.error(l+"没有设置弹窗名称!",this),null==s||null==(t=s.$lxLog)||t.mc(e.LX_BIDS_POPUPS.POP_NEXT,{toast_name:this.name,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||""}),o.log.info(l+"nextPop",this.name,null==(n=this.atcionList)||null==(a=n[this.popIndex])?void 0:a.name),this.popIndex+=1,null!=(u=this.atcionList)&&u[this.popIndex]&&p?this.showPop(i):o.log.info(l+"nextPop",this.name,"意向:流程结束")},p.popFinish=function(i,p,n){var a,u,h,r,d,c,_,m,P;this.name||o.log.error(l+"没有设置弹窗名称!",this),p?null==s||null==(_=s.$lxLog)||_.mc(e.LX_BIDS_POPUPS.POP_CLOSE,{toast_name:this.name,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||""}):null==s||null==(m=s.$lxLog)||m.mc(e.LX_BIDS_POPUPS.POP_FINISH,{toast_name:this.name,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||""}),this.popIndex===(null==(a=this.atcionList)?void 0:a.length)-1&&(null==s||null==(P=s.$lxLog)||P.mc(e.LX_BIDS_POPUPS.POP_NEXT,{toast_name:this.name,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||""})),o.log.info(l+"popFinish",this.name,null==(u=this.atcionList)||null==(h=u[this.popIndex])?void 0:h.name);var I=null==(r=this.atcionList)||null==(d=r[this.popIndex])||null==(c=d.popFinish)?void 0:c.bind(this),v={};I&&(v=Object.assign({},I(i,(0,t.default)({},this.popData[this.popIndex],null==i?void 0:i.detail)))),v.step=this.popIndex,this.popupController.popFinish((0,t.default)({},v,n))},p.willGoLandPage=function(i){var p,n,a,u,h,r,d;this.name||o.log.error(l+"没有设置弹窗名称!",this),null==s||null==(p=s.$lxLog)||p.mc(e.LX_BIDS_POPUPS.POP_JUMP,{url:(null==(n=this.popData[this.popIndex])?void 0:n.jumpUrl)||"",toast_name:this.name,popup_type:this.popupType,scene_id:this.sceneId,resource_id:this.popupId,resource_name:this.popupName||""});var c=null==(a=this.atcionList)||null==(u=a[this.popIndex])||null==(h=u.willGoLandPage)?void 0:h.bind(this),_={};this.nextPop({},!1),c&&(_=c(i,(0,t.default)({},this.popData[this.popIndex],null==i?void 0:i.detail))),o.log.info(l+"willGoLandPage",this.name,null==(r=this.atcionList)||null==(d=r[this.popIndex])?void 0:d.name),this.popFinish(i,!1,(0,t.default)({},_,{goLandingPage:!0}))},p.useRenderFunc=function(i){for(var p,t,o=arguments.length,e=new Array(o>1?o-1:0),n=1;n<o;n++)e[n-1]=arguments[n];return null==this||null==(p=this.popupController)||null==(t=p.selectComponent("#popup-render"))?void 0:t[i].apply(t,e)},i}();
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/1a16.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/1b5a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.getSkuIdList=function(e,s){void 0===s&&(s="string");var t=[];try{t=e.skusV1?JSON.parse(decodeURIComponent((null==e?void 0:e.skusV1)||"")).map((function(e){return e.id})):JSON.parse(decodeURIComponent((null==e?void 0:e.skus)||"")||"[]")}catch(e){r.log.error("getSkuIdList：Error！！！！\n",e)}return"numList"===s?t===[]?[]:t.map(Number):t.join()};var r=e().yx_req("./2ed2.js");
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/1b5a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/1e23.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.parseJumpUrl=function(e){var t=e.skuBaseList,s=(void 0===t?[]:t).map((function(e){return{type:null==e?void 0:e.type,id:e.skuId}})),r="skuListV1="+encodeURIComponent(JSON.stringify(s)),u=e.jumpUrl;return u?u+"&"+r:""};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/1e23.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/2014.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,t=e().yx_req("./1838.js");exports.__esModule=!0;var s=t(e().yx_req("./8e21.js")),o=e().yx_req("./b8a1.js")(r);exports.default=function(e){var r=e.attached,t=e.properties,i=void 0===t?{}:t,a=(i.dyProps||{}).observer;return i.dyProps={type:Object,observer:function(e,r){a&&a.call(this,e,r),e&&this.observerDy&&this.observerDy(e,r)}},e.properties=i,o((0,s.default)({},e,{attached:function(){r&&r.call(this)}}))};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/2014.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/217a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.addSubmitReview=function(e){return(0,t.post)({url:"/user/review/order/add/v1",body:e,params:{orderId:e.orderId},setting:{domain:i.getExhibitionDomain()}})},exports.commentGetSkuDetail=function(e){return(0,t.get)({url:"/core/sku/detail/bottom/btns",params:e,setting:{domain:i.getExhibitionDomain()}}).then((function(e){return e}))},exports.getCommentGuide=function(){return(0,t.get)({url:"/core/review/bad/prompt",setting:{domain:i.getExhibitionDomain()}})},exports.getMyComment=function(e){return(0,t.get)({url:"/core/review/order/query/v1",params:e,setting:{domain:i.getExhibitionDomain()}})},exports.getReportReasons=function(){return(0,t.get)({url:"/user/review/report/reasons/get",setting:{domain:i.getExhibitionDomain()}})},exports.getReviewEvaluation=function(e){return(0,t.get)({url:"/user/review/order/get/v1",params:e,setting:{domain:i.getExhibitionDomain()}})},exports.getReviewGuide=function(e){return(0,t.post)({url:"/core/review/guide/show",body:e,setting:{domain:i.getExhibitionDomain()}})},exports.getSharePic=function(e){return(0,t.post)({url:"/core/draw/template",body:e,setting:{domain:i.getExhibitionDomain()}})},exports.getSkuReviewListV1=function(e){return(0,t.get)({url:"/user/review/sku/get/v1",params:e,setting:{domain:i.getExhibitionDomain()}}).then((function(e){return e}))},exports.postReportReasons=function(e){return(0,t.post)({url:"/user/review/report/add",body:e,setting:{domain:i.getExhibitionDomain()}})};var t=e().yx_req("./009f.js"),i=e().yx_req("./a47a.js");
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/217a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/21a1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty");exports.__esModule=!0;var r=require("./d61a.js");exports.default={gbc_grocery_exhibition_popup_sudoku_result:[void 0,void 0,e({lxData:{toast_name:"新人专享品礼包-结果弹窗",index_id:-999}},r.PopupFlowAction.ActiveClick,(function(e,o){e.triggerEvent("popupAction",{type:r.PopupFlowAction.Jump,ext:{url:o.jumpUrl||"igrocery://www.grocery.com/centBuy"}})}))]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/21a1.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/24f9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component;exports.__esModule=!0;var t=e().yx_req("./b8a1.js")(r);exports.createComponent=function(e){return e},exports.defineComponent=function(e){return t(e)};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/24f9.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/264a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp;exports.__esModule=!0;var e=t().yx_req("./5c4b.js");exports.default={1:[{lxData:{toast_name:"新人红包-转盘弹窗"},activeClick:function(t){t.triggerEvent("popupAction",{type:e.PopupFlowAction.Next})}}]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/264a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/2725.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.default=void 0,exports.getQuestionDetail=s;var t=e().yx_req("./009f.js"),i=e().yx_req("./a47a.js");function s(e,s,a,o){void 0===a&&(a={}),void 0===o&&(o={});var r=e.skuId,u=e.questionId,d=a,n=d.limit,f=void 0===n?10:n,l=d.offset,p=void 0===l?0:l,q=d.firstRequest,v={questionId:+u,limit:f,offset:p,firstRequest:void 0===q||q};return r&&(v.skuId=+r),function(e){return(0,t.post)({url:"/core/qa/quesiton/detail",params:e,setting:{domain:(0,i.getExhibitionDomain)()}})}(v)}exports.default={pagePath:"/subPackages/standardLanding/pages/questionDetail/index",callback:s};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/2725.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/2774.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.gbcShowLxData=function(e,o){var t=o.popData,a=o.popupIndex,u=o.popupType,i=o.popupData,r=(null==t?void 0:t.templateKey)||(null==i?void 0:i.templateKey);if(void 0!==a&&void 0!==u){var l={};r&&(l.lxData={},l.popupKey=r+"-"+a),e.triggerEvent("popupAction",{type:p.PopupFlowAction.Show,ext:l})}};var p=require("./d61a.js");
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/2774.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/2948.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,o,p,a,r,s,n,S,x,i,E,d,l,D,T,U,c,m,y,N,O;exports.__esModule=!0,exports.UnconventionalType=exports.QuestionShowCondition=exports.NormalType=exports.MiddleType=exports.EWordFiltrate=exports.ESearchType=exports.EPageType=exports.EMiddleProcessStep=exports.ELxEventType=exports.EChannel=exports.AnswerType=void 0,(t=e||(exports.MiddleType=e={})).NORMAL="NORMAL",t.UNCONVENTIONAL="UNCONVENTIONAL",t.FOLD="FOLD",(p=o||(exports.NormalType=o={})).HIS="HIS",p.HOT="HOT",p.GUESSMIDDLE="GUESSMIDDLE",p.GUESSSUG="GUESSSUG",(r=a||(exports.UnconventionalType=a={})).SUG="SUG",r.SUGBACKUP="SUGBACKUP",(n=s||(exports.ESearchType=s={})).jump="jump",n.keyBoard="keyBoard",n.click="click",n.nextPage="nextPage",(x=S||(exports.EPageType=S={})).middle="middle",x.result="result",(E=i||(exports.EChannel=i={})).app="app",E.meituan="meituan",(l=d||(exports.EMiddleProcessStep=d={})).dataStart="dataStart",l.dataDone="dataDone",l.getPreFetchData="getPreFetchData",l.preSetData="preSetData",l.afterSetData="afterSetData",l.completeSetData="completeSetData",(T=D||(exports.ELxEventType=D={})).mv="mv",T.mc="mc",T.pv="pv",(c=U||(exports.AnswerType=U={}))[c.GRADE=1]="GRADE",c[c.OPTION=2]="OPTION",c[c.INPUT=3]="INPUT",(y=m||(exports.QuestionShowCondition=m={}))[y.LOW=1]="LOW",y[y.HIGH=2]="HIGH",y[y.MIDDLE=3]="MIDDLE",(O=N||(exports.EWordFiltrate=N={})).promotion="promotion",O.festival="festival";
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/2948.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/2dd0.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var r=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.M_STEPS=void 0,exports.errReporter=function(r,t){void 0===t&&(t={}),function(r){void 0===r&&(r={});var t=r,e=t.name,i=void 0===e?"":e,o=t.errMsg,s=void 0===o?"":o;return"NetworkError"===i||s.startsWith("request:fail")||s.startsWith("request: fail")}(t)?function(r,t){var e;void 0===t&&(t={});var i=t,s=i.message,n=i.stack,a=r,c="error";l.includes(s)&&(a=r+" "+s,c="info"),null==o||null==(e=o.getModule("cat"))||e.reportError({category:"ajaxError",sec_category:"_"+a,level:c,content:"ajaxError: err msg: "+s+", err stack: "+n+", err json: "+JSON.stringify(t),type:"business"})}(r,t):function(r,t){var e;void 0===t&&(t={});var s=t,n=s.message,a=s.stack,c=r;l.includes(n)&&(c=r+" "+n+" [expected error]"),null==o||null==(e=o.getModule("cat"))||e.reportError(i.REQUEST_ON_ERROR(c,"jsError: err msg: "+n+", err stack: "+a+", err json: "+JSON.stringify(t)))}(r,t)},exports.reportCustom=function(r,t,e){var i;void 0===t&&(t=1),void 0===e&&(e={}),null==o||null==(i=o.$cat)||i.reportCustomMetrics(r,t,e)},exports.reportCustomV2=s,exports.reportFpData=function(r,t){void 0===t&&(t="");var i={gsiListModify:0,clfListModify:0,voListModify:0};if(r&&!(0,e.isEmptyObject)(r)){var o,n,l,a,c=r.seckillingVOList,u=r.seckillTabInfoList,E=r.seckillClassificationList;i.voListModify=(null==c||null==(o=c[0])||null==(n=o.skuList)?void 0:n.length)||0,i.clfListModify=(null==E?void 0:E.length)||0,i.gsiListModify=(null==u||null==(l=u[0])||null==(a=l.seckillSkuInfos)?void 0:a.length)||0}Object.keys(i).forEach((function(r){s("SECKILL_FP_MONITOR",1,{sampleRate:.1,type:r+t,length:i[r]})}))},exports.reportMetrics=function(r,e){try{if(r&&e){var i=Date.now()-r;t.metrics.addPoint({key:n,step:e,duration:i})}}catch(r){}},exports.reportSize=function(r,e){try{r&&e&&t.metrics.addPoint({key:n,step:e,size:r})}catch(r){}};var t=r().yx_req("./6017.js"),e=r().yx_req("./0865.js"),i=r().yx_req("./2478.js").CAT_SEC_CATEGORY,o=r();function s(r,t,e){var i;void 0===t&&(t=1),void 0===e&&(e={}),null==o||null==(i=o.$cat)||i.reportCustomMetricsV2(r,t,e)}var n="NEW_SECKILL";exports.M_STEPS={CACHE_FMP:"SECKILL_CACHE_FMP",FMP:"SECKILL_FMP",SETDATA:"SECKILL_SETDATA",REQUEST:"SECKILL_REQUEST",FP:"SECKILL_FP",FP_SIZE:"SECKILL_FP_SIZE"};var l=["服务器错误 403","服务器错误 400","服务器错误 431","网络异常","网络异常~","您的登录凭证已失效，请重新登录","您的登录凭证已失效，请尝试重新登录"];
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/2dd0.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/35aa.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/typeof"),r=require("./_api.js").qw.getApp,t=r().yx_req("./7ad3.js"),n=r().yx_req("./1838.js");exports.__esModule=!0,exports.checkFrequency=function(r){var t=r.taskId,n=void 0===t?null:t,o=r.floatPosition,a=void 0===o?0:o,s=r.floatType,i=void 0===s?0:s,c=r.cid,p=void 0===c?"c_youxuan_shouye":c;return new Promise((function(r){if("number"==typeof n){var t=function(){var r=h.registerExtendedAPI({supportAsync:!0,supportSync:!1,name:"checkFrequency",scope:"mtapp"});return u.log.info(P+"get checkFrequencyApi ",r,e(null==r?void 0:r.callAsync)),r}();q({step:"check_start"}),t&&"function"==typeof t.callAsync?(q({step:"check_in"}),t.callAsync({params:{biz:"youxuan",realCid:p,taskId:""+n,floatPosition:""+a,floatType:""+i},success:function(e){q({step:"success"}),u.log.info(P+"checkFrequencyApi success",e),r(!0)},fail:function(e){q({step:"fail",code:null==e?void 0:e.errCode,errMsg:null==e?void 0:e.errMsg}),u.log.error(P+"mt_frequency: checkFrequencyApi failed",e&&JSON.stringify(e)),(null==e?void 0:e.errCode)<1e3?r(!0):r(!1)}})):(q({step:"check_out"}),u.log.error(P+"not support checkFrequencyApi"),r(!0))}else r(!0)}))},exports.fetchPopup=function(e){return k.apply(this,arguments)},exports.getCashBack=function(e){return new Promise((function(e,t){var n=r();(0,c.getCommonFinger)().then((function(r){return e({appletsFingerprint:(null==r?void 0:r.weChatFingerprint)||"",fingerprint:(null==r?void 0:r.fingerprint)||"",wxRiskLevel:JSON.stringify({openId:n.$user?n.$user.openId:"",appId:"wxde8ac0a21135c07d",mchid:"1399386702"})})}))})).then((function(r){return(0,s.post)({url:"/activity/interact/placeorder/lottery",body:(0,o.default)({},e,{RiskCheckModel:r})})}))},exports.getPopupByScene=_,exports.offCoupon=function(e){return(0,s.post)({url:"/homepage/coupon/v3/"+(e.poiIdStr||e.poiId)+"/offCoupon",params:e,body:{}})},exports.reportBannerData=function(r){var t=r.taskId,n=void 0===t?void 0:t,o=r.floatPosition,a=void 0===o?0:o,s=r.dataType,i=void 0===s?0:s,c=r.cid,p=void 0===c?"c_youxuan_shouye":c;if("number"==typeof n){var l=function(){var r=h.registerExtendedAPI({supportAsync:!0,supportSync:!1,name:"reportBannerData",scope:"mtapp"});return u.log.info(P+"get reportBannerDataApi ",r,e(null==r?void 0:r.callAsync)),r}();l&&"function"==typeof l.callAsync&&l.callAsync({params:{biz:"youxuan",taskId:""+n,floatPosition:""+a,realCid:p,dataType:""+i},success:function(e){u.log.info(P+"reportBannerDataApi success",e)},fail:function(e){u.log.error(P+"reportBannerDataApi failed",e&&JSON.stringify(e))}})}},exports.turntableAssign=function(e){return(0,s.post)({url:"/coupon/turntable/assign",body:e})};var o=n(r().yx_req("./8e21.js")),a=n(r().yx_req("./9af8.js")),s=r().yx_req("./009f.js"),i=r().yx_req("./3cec.js"),u=r().yx_req("./2ed2.js"),c=r().yx_req("./6130.js"),p=r().yx_req("./b1d6.js"),l=r().yx_req("./8195.js"),d=n(r().yx_req("./74f8.js")),f=r().yx_req("./b649.js"),y=r().yx_req("./913d.js"),g=r().yx_req("./dac4.js"),v=require("./54ce.js"),x=r().yx_req("./ec3a.js"),m=n(r().yx_req("./b232.js")),h=r().yx_req("./76a9.js");function q(e){try{m.default.$cat.reportCustomMetrics("mt_banner_frequency",1,e)}catch(e){}}function _(e,r){return b.apply(this,arguments)}function b(){return(b=(0,a.default)(t.mark((function e(n,a){var i,u,c,g,v,x,m;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(void 0===a&&(a={}),e.prev=1,!["pages/index/index","pages/main/index"].includes((0,p.getCurrentPageMapRoute)())){e.next=12;break}return c=(0,l.getAdParams)(),e.next=7,(0,p.getAppActivationParams)();case 7:g=e.sent,v=(null==(u=r())?void 0:u.$appShowOptions)||{},x=v.query,m=(x||{}).utm_campaign,n=(0,o.default)({},n,c,g),a.businessEntrace=m;case 12:a.sceneValue=d.default.getAlgoParams(),a.isCentbuyDirect=!!(0,f.canRedirectFront)()||(0,f.getCentbuyDirectFlag)(),a.firstTimeRequest=!0,a.mayJumpBackPage=!0,(null==(i=r())?void 0:i.openSourceType)===y.OpenSourceType.MMP_TAB&&(n.userType=1),e.next=22;break;case 20:e.prev=20,e.t0=e.catch(1);case 22:return e.abrupt("return",(0,s.post)({url:"/operate/aggregation/popup",body:n,params:a,setting:{encryptBody:["oaid","idfa"]}}));case 23:case"end":return e.stop()}}),e,null,[[1,20]])})))).apply(this,arguments)}var A="[popup][sender]";function k(){return(k=(0,a.default)(t.mark((function e(n){var o,a,s,p,l,d,f,y,m,h,q,b;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r(),a={},o.$poi.getPoiIdStr()){e.next=13;break}return e.prev=3,e.next=6,(0,v.genPoiParams)(!0);case 6:a=e.sent,e.next=13;break;case 9:return e.prev=9,e.t0=e.catch(3),u.log.info(A+" fetchPopup 获取无门店请求参数异常",e.t0),e.abrupt("return");case 13:return e.prev=13,e.next=16,(0,c.getRiskParams)();case 16:s=e.sent,s=JSON.stringify(s),e.next=24;break;case 20:return e.prev=20,e.t1=e.catch(13),u.log.error(A+" fetchPopup 获取弹窗风控参数异常",e.t1),e.abrupt("return");case 24:return e.prev=24,d=(null==(p=(0,i.getAppShowOp)())?void 0:p.query)||{},f=d.sfrom,y=void 0===f?"":f,m=d.jumpFrom,h=void 0===m?"":m,q={sceneId:(null==n?void 0:n.sceneId)||(0,x.getSceneId)(),poiId:o.$poi.getPoiId(),poiIdStr:o.$poi.getPoiIdStr(),filterType:[].concat(g.popupLogger.getFilter(),(null==n?void 0:n.filterType)||[]),popupTypes:[],riskParams:s||"",isFromShareCardFirst:(null==n?void 0:n.isFromShareCardFirst)||!1,sfrom:y||h||"",mayJump:!(null==n||!n.mayJump),routeId:(null==n?void 0:n.routeId)||"",pageAccessId:null!=(l=null==n?void 0:n.pageAccessId)?l:(0,x.getPageAccessId)()},e.next=29,_(q,a);case 29:return b=e.sent,e.abrupt("return",b);case 33:e.prev=33,e.t2=e.catch(24),u.log.error(A+" fetchPopup 弹窗聚合接口请求异常",e.t2);case 36:case"end":return e.stop()}}),e,null,[[3,9],[13,20],[24,33]])})))).apply(this,arguments)}var P="mt_frequency: ";
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/35aa.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/3a43.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),o=require("./_api.js").qw.getApp;exports.__esModule=!0;var p=o().yx_req("./009f.js"),t=o().yx_req("./2ed2.js"),i=require("./d61a.js"),r=o();exports.default={gbc_grocery_exhibition_popup_sudoku:[void 0,e({lxData:{toast_name:"新人专享品礼包",popup_type:1,index_id:-999}},i.PopupFlowAction.ActiveClick,(function(e){var o;(o={poiId:r.$poi.getPoiId(),poiIdStr:r.$poi.getPoiIdStr()},(0,p.post)({url:"/homepage/popup/poi/"+(o.poiIdStr||o.poiId)+"/won/prize",body:o})).then((function(e){0!==(null==e?void 0:e.code)&&(0,i.toast)((null==e?void 0:e.message)||"更新新人权益出错")})).catch((function(e){return t.log.error("更新新人权益出错:",e)})),e.triggerEvent("popupAction",{type:i.PopupFlowAction.Next})}))]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/3a43.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/3aaa.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.turnTableData={turnTableAni:{}},exports.turnTable={turnTableAnimation:function(t,n){var e,a,i,r,l,u,o=this,s=null==(e=this.data.renderData)||null==(a=e.itemList)?void 0:a.find((function(n){return n.id===t})),d=0;d=n>=0?(null==s||null==(i=s.prizeItems)||null==(r=i[n])?void 0:r.rotate)||0:(null==s||null==(l=s.prizeItems)||null==(u=l.find((function(t){return t.prize})))?void 0:u.rotate)||0,d+=1800;var f=this.data.turnTableAni||{};f[t]={rotation:0},this.safeSetData({turnTableAni:f},(function(){f[t]={rotation:d},o.safeSetData({turnTableAni:f})}))}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/3aaa.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/3b36.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var E,e,S,A,I,N;exports.__esModule=!0,exports.ruleOrderItemDetailNums=exports.ReducePriceTypeEnum=exports.CouponStatusEnum=exports.COUPONSTATUS=void 0,(e=E||(exports.CouponStatusEnum=E={}))[e.CAN_ASSIGN=1]="CAN_ASSIGN",e[e.HAS_ASSIGNED=2]="HAS_ASSIGNED",e[e.NO_STOCK=3]="NO_STOCK",e[e.HAS_USED=4]="HAS_USED",e[e.EXPIRED=5]="EXPIRED",e[e.INVALID=6]="INVALID",(A=S||(exports.ReducePriceTypeEnum=S={}))[A.AMOUNT=0]="AMOUNT",A[A.DISCOUNT=1]="DISCOUNT",A[A.FREE_CARRIAGE=2]="FREE_CARRIAGE",(N=I||(exports.COUPONSTATUS=I={}))[N.REC_COUPON=-1]="REC_COUPON",N[N.VALID_NOUSE=1]="VALID_NOUSE",N[N.VALID_USED=2]="VALID_USED",N[N.INVALID=3]="INVALID",N[N.EXPIRED=4]="EXPIRED",N[N.RECOVERY=5]="RECOVERY",exports.ruleOrderItemDetailNums=20;
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/3b36.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/4050.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,o=e().yx_req("./1838.js");exports.__esModule=!0;var i=o(e().yx_req("./8e21.js")),s=require("./1a16.js");e(),exports.seckillSku=new s.PopLogic({popupType:20,name:"秒杀商品弹窗",atcionList:[{name:"秒杀商品弹窗-限时秒杀",showPop:function(e){this.popupController.openPop("showVMarketSku",(0,i.default)({},e,{activityName:"seckill"}))},activeClick:function(e,o){var i=((null==o?void 0:o.skuBaseList)||[]).map((function(e){return e&&e.skuId}));this.popupController.goLandingPage(o.jumpUrl,{skuList:i})}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/4050.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/49dd.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=e().yx_req("./7ad3.js"),t=e().yx_req("./1838.js");exports.__esModule=!0;var a,o=t(e().yx_req("./8e21.js")),s=t(e().yx_req("./9af8.js")),n=e().yx_req("./c16e.js"),u=t(e().yx_req("./b232.js")),l=e().yx_req("./2ed2.js"),i=e().yx_req("./ee64.js"),c=e().yx_req("./0a05.js"),E=require("./5c32.js"),d=require("./612a.js"),x=t(e().yx_req("./8fba.js"));exports.searchResultPrefetch={pagePath:"/pages/searchResult/index",options:{type:n.PreFetchingType.NAVIGATE},callback:(a=(0,s.default)(r.mark((function e(t,a){var s,n,_,h,p,f,R,m,y,S,v,T,g,w,q,P;return r.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u.default.$poi.getPoiIdStr()){e.next=4;break}throw(s=new Error("路由预请求无门店信息")).name=d.PREFETCH_ERR_POI_MESSAGE,s;case 4:if(n=c.JumpStraightArray.some((function(e){return e===(null==a?void 0:a.source)})),_={},h=!1,p=x.default.isHitVillage(),f=p?"1":"0",e.prev=9,l.log.info(d.MN+"--搜索链路--预请求【0】>>>>>>>>>搜索词",(null==a?void 0:a.searchText)||(null==a?void 0:a.showText)),!n){e.next=25;break}if(null!=a&&a.searchText||null!=a&&a.showText){e.next=15;break}throw h=!0,new Error;case 15:return R=(0,E.createQueryId)((null==a?void 0:a.searchText)||(null==a?void 0:a.showText)),m=c.searchFrom[null==a?void 0:a.source]||"",y=(0,E.handleOuterParams)((null==a?void 0:a.searchParams)||{}),S=(0,o.default)({keyword:a.searchText,offset:0,limit:30,last:0,from:m,moduleName:null==a?void 0:a.moduleName,topSkuId:(null==a?void 0:a.topSkuId)||(null==a?void 0:a.skuId),queryId:R,needConfigurationTemplate:!0},y,{pageFrom:d.PAGE_FROM,villagerVersionMode:f}),e.next=21,(0,i.newSearch)(S);case 21:(_=e.sent).uniqueId=R,e.next=31;break;case 25:return v=(0,E.getSearchHistory)(),T=v.searchHistory,g=(T||[]).map((function(e){return e.searchText})),w={cityid:u.default.$poi.getCityId()||"",history:g,moduleName:null==a?void 0:a.moduleName,offset:0,pageFrom:d.PAGE_FROM,villagerVersionMode:f},e.next=30,(0,i.hotwords)(w);case 30:_=e.sent;case 31:e.next=46;break;case 33:if(e.prev=33,e.t0=e.catch(9),!h){e.next=42;break}throw l.log.error(d.MN+","+d.PREFETCH_ERR_MESSAGE+",未获取到关键词"),(q=new Error(d.PREFETCH_ERR_MESSAGE+",未获取到关键词")).name=d.PREFETCH_ERR_MESSAGE+",未获取到关键词",q;case 42:throw l.log.error(d.MN+","+d.PREFETCH_ERR_MESSAGE),(P=new Error(d.PREFETCH_ERR_MESSAGE)).name=d.PREFETCH_ERR_MESSAGE,P;case 46:return e.abrupt("return",_);case 47:case"end":return e.stop()}}),e,null,[[9,33]])}))),function(e,r){return a.apply(this,arguments)})};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/49dd.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/4a2d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.bidMv={noSku:"b_youxuan_atfd2fdf_mv",noSearchSku:"b_youxuan_frotul0u_mv",defaultWord:"b_youxuan_snhlj1e8_mv",festival:"b_youxuan_lhtn3h4b_mv",wordFiltrate:"b_youxuan_3lgp932k_mv"},exports.bidMc={searchBoxClick:"b_youxuan_31ixld6w_mc",trySearch:"b_youxuan_1ss0747r_mc",saleBanner:"b_youxuan_a44fefxc_mc",festival:"b_youxuan_lhtn3h4b_mc",defaultWord:"b_youxuan_id3lotth_mc",clickFold:"b_youxuan_vtb8lnrk_mc",clearHistory:"b_youxuan_zmz98njf_mc",onClickClear:"b_youxuan_h5lbit41_mc",middleBoxClick:"b_youxuan_lc8qfhhe_mc",onShare:"b_youxuan_y5g64pno_mc",middleBack:"b_youxuan_lh343dcq_mc",wordFiltrate:"b_youxuan_3lgp932k_mc"},exports.lxCid={SEARCH_MIDDLE:"c_youxuan_searchhomepage",SEARCH_RESULT:"c_youxuan_searchresult"};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/4a2d.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/4cbe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./7ad3.js"),a=t().yx_req("./1838.js");exports.__esModule=!0;var r=a(t().yx_req("./fb52.js")),i=a(t().yx_req("./9af8.js")),n=t().yx_req("./2ed2.js"),s=t().yx_req("./009f.js"),o=t().yx_req("./6130.js"),p=t().yx_req("./5c4b.js"),u=a(require("./264a.js")),c=t();function f(){return h.apply(this,arguments)}function h(){return(h=(0,i.default)(e.mark((function t(){var a;return e.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,o.getRiskParams)();case 2:return a=t.sent,t.abrupt("return",(0,s.post)({url:"/operate/aggregation/take/poi/"+(c.$poi.getPoiIdStr()||c.$poi.getPoiId())+"/grocery/money/activity",body:a}));case 4:case"end":return t.stop()}}),t)})))).apply(this,arguments)}exports.default=new function(){this.methods={onPopDataChange:function(t){(0,p.dispatchShowLxData)(this,u.default);var e=t.awards;if(e&&e.length){var a=[e.find((function(t){return t.valid}))];a.push.apply(a,(0,r.default)(e.filter((function(t){return!t.valid})))),this.setData({wheel:a})}},onAnimationStart:function(){this.setData({isRotate:!0})},onAnimationStartMCQ:function(){var t=this;return(0,i.default)(e.mark((function a(){var r,i;return e.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.isRotate){e.next=2;break}return e.abrupt("return");case 2:return r="rotate-fail",e.prev=3,t.isRotate=!0,e.next=7,f();case 7:if(0!==(null==(i=e.sent)?void 0:i.code)){e.next=13;break}r="rotate-success",t.success=!0,e.next=14;break;case 13:throw new Error(JSON.stringify(i));case 14:e.next=19;break;case 16:e.prev=16,e.t0=e.catch(3),n.log.log("<pop MCQ> 领取失败",e.t0);case 19:t.setData({prize:r});case 20:case"end":return e.stop()}}),a,null,[[3,16]])})))()},onRotateEnd:function(){var t=this;setTimeout((function(){t.setData({isRotate:!1}),t.data.popData.__isMaicaiqian&&!t.success?setTimeout((function(){t.popFinish()}),1e3):t.data.isPopupFlow?(0,p.dispatchActiveClickActions)(t,u.default):t.triggerEvent("activeClick")}),1e3)},popFinish:function(){this.data.isPopupFlow?this.triggerEvent("popupAction",{type:p.PopupFlowAction.Finish}):this.triggerEvent("popFinish"),this.setData({show:!1})}},this.data={deg:0,isRotate:!1,bagList:[]},this.properties={show:{type:Boolean},popData:{type:Object,observer:function(t){this.onPopDataChange(t)}},isPopupFlow:{type:Boolean,value:!1},popupType:Number,popupIndex:Number}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/4cbe.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/54ce.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),r=e().yx_req("./1838.js");exports.__esModule=!0,exports.genPoiParams=function(e){return p.apply(this,arguments)};var n=r(e().yx_req("./5e9d.js")),o=r(e().yx_req("./9af8.js")),a=r(e().yx_req("./d4c2.js")),s=e();function i(){return u.apply(this,arguments)}function u(){return(u=(0,o.default)(t.mark((function e(){var r,o,i,u,p,d;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=s.$store.getCacheValue("logindata"),i={},(o=[]).push(a.default.getLocationPromise()),r&&r.openIdCipher||o.push(s.$login.beforeLocationLogin()),e.next=8,Promise.all(o);case 8:u=e.sent,p=(0,n.default)(u,1),d=p[0],i={location:d};case 12:return e.abrupt("return",i);case 13:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function p(){return(p=(0,o.default)(t.mark((function e(r){var n,o,a,u,p,d,c,l,f,g,h,x,y;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.$appShowOptions.pendingSceneVal,u=a.r,p=a.g,d={latitude:0,longitude:0},e.next=4,i();case 4:return c=e.sent,l=c.location,f={strategy:1},(d=l)&&d.longitude&&(f.latitude=d.latitude,f.longitude=d.longitude),g=s.$appShowOptions.getExtPoiIds(),h=g.extPoiIds,x=g.shareUserId,((y=g.extPoiIdStr)||+h>0)&&(f.poiIdStr_poiIds="undefined"===y?"":y,f.poiIds=h,f.strategy=3,f.shareUserId=x),(u||p)&&(u?f.qrCode="r="+u:p&&(f.qrCode="g="+p),f.qrCode=""+f.qrCode,f.strategy=4),(null==(n=s.$appShowOptions)||null==(o=n.query)?void 0:o.sceneCode)||s.$sceneCode,f.prefetch=0,e.abrupt("return",f);case 17:case"end":return e.stop()}}),e)})))).apply(this,arguments)}
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/54ce.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/55b5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,r=t().yx_req("./1838.js");exports.__esModule=!0;var e=r(t().yx_req("./b232.js"));exports.default=function(){function t(){}return t.convertSkuId=function(t){return Number(t&&t.skuId||"")},t.convertProductPattern=function(t){return Number(t&&t.productPattern)},t.getCurrentPoiId=function(){return e.default.$poi.getPoiId()},t.getCurrentPoiIdStr=function(){return e.default.$poi.getPoiIdStr()},t.convertTagId=function(t){return t&&t.tagId?Number(t.tagId):null},t.convertOrderByType=function(t){return t&&t.tagId?6:"1"===t.activePic?3:1},t}();
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/55b5.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/5b6e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.default=void 0,exports.getSkuInfo=i,exports.submitQuestion=function(t){return(0,s.post)({url:"/core/qa/quesiton/post",params:{},body:t,setting:{domain:(0,e.getExhibitionDomain)()}})};var e=t().yx_req("./a47a.js"),s=t().yx_req("./009f.js");function i(t){return(0,s.post)({url:"/core/qa/quesiton/edit",body:{skuId:+(t.sku_id||t.skuId)},setting:{domain:(0,e.getExhibitionDomain)()}})}exports.default={pagePath:"subPackages/standardLanding/pages/questionEdit/index",callback:i};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/5b6e.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/5bac.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.generateParams=i,exports.getSubjectGoods=u;var o=t(e().yx_req("./8e21.js")),s=e().yx_req("./009f.js"),r=e().yx_req("./3a6d.js"),a=t(e().yx_req("./8fba.js"));function i(e,t,s){void 0===s&&(s={});var i=t.$poi,u=i.getPoiId(),p=i.getPoiIdStr(),d=s.isRoutePrefetchNew,l=void 0===d?{}:d,n=e.topSkusList&&decodeURIComponent(e.topSkusList);return{params:(0,o.default)({poiId:u,poiIdStr:p,tabId:s.tabId||0,type:0,offset:s.offset||0,limit:s.limit||15,subjectType:e.subjectType,subjectTemplateId:(null==e?void 0:e.subType)||null,usePageReqToken:!0,themeCountScene:e.themeCountScene,topSkusList:n,source:e.source,firstSubjectPage:!0,pageFrom:e.pageFrom,villagerVersionMode:null==a.default?void 0:a.default.getVillagerVersionMode()},s,r.isRoutePrefetch,l),body:{}}}function u(e,t,o){void 0===o&&(o={});var r=i(e,t,o),a=r.params,u=r.body;return(0,s.post)({url:"/poi/"+(a.poiIdStr||a.poiId)+"/subject/page",params:a,body:u,setting:{traceIdFilter:!0}}).then((function(e){return e}))}exports.default={pagePath:"/subPackages/specialList/pages/specialList/index",callback:u};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/5bac.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/5c32.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("./_api.js").qw.getApp,r=t().yx_req("./1838.js");exports.__esModule=!0,exports.getOverrideItemListData=exports.getLayerSkuList=exports.getInitalPreRenderProxyProps=exports.getInitalPreRenderData=exports.debounce=exports.createQueryId=exports.creatTthSchemeUrl=exports.creatSchemeUrl=void 0,exports.getRowSceneTagValue=y,exports.pushData=exports.parseSugText=exports.jumpToOldFeedbackPage=exports.judgeLowerPrice=exports.handleWordFiltrate=exports.handlePrice=exports.handleOuterParams=exports.handleMiddleSkuSlice=exports.handleMiddleSku=exports.handleLxReport=exports.handleItemListNew=exports.handleFiltrate=exports.getTthLabelsInfo=exports.getSearchHistory=void 0,exports.reportResidueKeys=function(e,r,n){var o,i,l=Object.keys(r||{})||[],a=l.filter((function(e){return!(null!=n&&n.includes(e))})).join(","),s=null!=a&&a.length?h.ReportValue.SUCCESS:h.ReportValue.FAILED;null==(o=t())||null==(i=o.$cat)||i.reportCustomMetricsV2(e,s,{sampleRate:1,originalKeys:l.join(","),residueKeys:a})},exports.updateSearchHistoryCache=exports.unique=exports.throttle=exports.showFeedbackEntry=void 0;var n=r(t().yx_req("./8e21.js")),o=r(t().yx_req("./5e9d.js")),i=t().yx_req("./2ed2.js"),l=require("./612a.js"),a=require("./2948.js"),s=t().yx_req("./0a05.js"),u=t().yx_req("./d990.js"),c=t().yx_req("./1fcc.js"),d=r(t().yx_req("./b232.js")),p=require("./77d5.js"),f=require("./4a2d.js"),h=t().yx_req("./422a.js");function g(e){return void 0===e&&(e=[]),e.some((function(t,r){var n;return(null==t?void 0:t.fold)&&(null==(n=e[r+1])?void 0:n.fold)}))}exports.unique=function(e,t){void 0===t&&(t=function(e){return e});for(var r=[],n=0,o=e.length;n<o;n++){for(var i=0,l=r.length;i<l&&t(e[n])!==t(r[i]);i++);i===l&&r.push(e[n])}return r},exports.parseSugText=function(e,t){var r=t.replace(/(\[|\\|\^|\$|\.|\||\?|\*|\+|\(|\))/g,"\\$1"),n=new RegExp(r,"g"),i=n.exec(e),l=[],a=0;if(i&&(""+r).length){for(;null!=i;){var s=i,u=(0,o.default)(s,1)[0],c=i.index,d=e.slice(a,c);d&&l.push({text:d,highLight:!1}),l.push({text:u,highLight:!0}),a=c+u.length,i=n.exec(e)}var p=e.slice(a);p&&l.push({text:p,highLight:!1})}else l.push({text:e,highLight:!1});return l},exports.debounce=function(e,t){var r=this,n=null;return function(){for(var o=arguments.length,i=new Array(o),l=0;l<o;l++)i[l]=arguments[l];clearTimeout(n),n=setTimeout((function(){e.apply(r,i)}),t)}};var v=exports.handlePrice=function(e){return e.slice(1)};function x(e){var t=(e||{}).v3Tags;return(void 0===t?[]:t).map((function(e){var t,r;return((null==e||null==(t=e.styleText)?void 0:t.text)||-999)+"_"+((null==e||null==(r=e.image)?void 0:r.url)||-999)})).join(",")}function y(e){var t,r=e||{},n=r.topClickInfo,o=r.seckillInfoV2,i=r.recReasonV2VO,l="";if(n)if(3===n.type)(0,c.isMTTiny)()||(0,c.isMTTurbo)()||(0,c.isAppTiny)()||(l+="直播/榜单/服务保障/临期标签/品类标签_"+(null==(t=n.text)?void 0:t.text)+",");else if(4===n.type){var a;l+="直播/榜单/服务保障/临期标签/品类标签_"+(null==(a=n.serviceTagList)?void 0:a.join("_"))+","}else if(7===n.type)l+="直播/榜单/服务保障/临期标签/品类标签"+(n.childTags||[]).reduce((function(e,t){return e+"_"+(t.text||"-999")}),"")+",";else{var s;l+="直播/榜单/服务保障/临期标签/品类标签_"+(null==(s=n.text)?void 0:s.text)+","}return o&&(l+="秒杀进度条_"+o.salePercentText+","),i&&(l+="推荐理由_"+i.recReasonText.text+","),l||"-999"}exports.judgeLowerPrice=function(e){var t="-999",r=e&&e[0]||{};if(r&&r.lowPriceInfoVO){var n=r.lowPriceInfoVO,o=n.historyPrice,i=n.lowPrice,l=r.lowPriceInfoVO.enhanced;t=(o=v(o))+"-"+(i=v(i))+"-"+l}return t},exports.pushData=function(e,t){Object.assign(e,t)},exports.throttle=function(e,t){var r=Date.now();return function(){if(Date.now()-r>=t){for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];e.apply(this,o),r=Date.now()}}},exports.createQueryId=function(e){var r;return((null==(r=t())?void 0:r.$uuid)||"0")+"_"+e+"_"+Date.now()},exports.getSearchHistory=function(){var e,r,n,o={searchHistory:[],contentWidth:-1};return o.searchHistory=((null==(e=t())?void 0:e.$store.getOrInit(l.SEARCH_HISTORY_KEY).value)||[]).filter((function(e){return e&&e.searchText&&e.showText})),o.contentWidth=(null==(r=t())||null==(n=r.$store.getOrInit(l.SEARCH_HISTORY_CONTENT_WIDTH).value)?void 0:n.contentWidth)||-1,o},exports.updateSearchHistoryCache=function(e,r){var n,o;null==(n=t())||n.$store.updateCache(l.SEARCH_HISTORY_KEY,r),null==(o=t())||o.$store.updateCache(l.SEARCH_HISTORY_CONTENT_WIDTH,{contentWidth:e})},exports.creatSchemeUrl=function(e,t){var r="",n={protocol:"search_result",source:t===a.EPageType.result?s.JumpStraightValue.fromSearchBtn:s.searchFrom.his,searchText:encodeURIComponent("水果"),showText:encodeURIComponent("水果")};r=e===a.EChannel.app?l.channelUrl.app:l.channelUrl.meituan;var o=Object.keys(n).map((function(e){return e+"="+n[e]})).join("&"),u=encodeURIComponent("/pages/searchResult/index?"+o);return i.log.info(l.MN+" "+e+"渠道跳链",""+r+u),""+r+u},exports.creatTthSchemeUrl=function(e){var t=e;if(!t)return i.log.info(l.MN+" [creatTthSchemeUrl] 团好货跳链未下发"),"";var r=t=decodeURIComponent(e);return i.log.info(l.MN+" 美小渠道团好货跳链",r),r},exports.handleItemListNew=function(e,t){var r=e[l.SKU_LIST_AREA_VOS]||[],n=t.requestid,o=t.offset,a=t.jumpOptions,s=t.keyword,c=t.picSifts,d=t.searchBannerObject,p=t.oldItemList,f=t.existFrozenBar,h=t.index30,v=(null==e?void 0:e.total)>(null==e?void 0:e.recommendDynamicLimit)?(null==e?void 0:e.offset)/(null==e?void 0:e.recommendDynamicLimit)+1:1,x=o>0,y=[],m=!1,S=x,I=x;if(function(e){void 0===e&&(e=[]);var t=null;e.some((function(r,n){var o,i,l,a,s,u;switch(n){case 0:null==r||!r.fold||null!=(o=e[n+1])&&o.fold||null!=(i=e[n+2])&&i.fold||(t=n);break;case e.length-1:null==r||!r.fold||null!=(l=e[n-1])&&l.fold||null!=(a=e[n-2])&&a.fold||(t=n);break;default:null!=(s=e[n-1])&&s.fold||null==r||!r.fold||null!=(u=e[n+1])&&u.fold||(t=n)}if(null!==t)return!0}))&&(e[t].fold=!1,i.log.info(l.MN+" handleSingleFold 商品不连续折叠且数量为1,强制显示 下标为:",t))}(r=r.map((function(t,r,o){switch(t.unique=t.type+"-"+r,t.requestid=n,+t.type){case l.searchModule.commodity.type:var c=t.skuItem;t.unique=t.type+"-"+c.skuId,c.requestid=n,c.unique=c.skuId+"-"+r,c.moduleSku||"4"!==(null==a?void 0:a.addSource)||delete a.addSource,c.jumpOptions=a,t.type!==l.searchModule.commodity.type||t.fold||"number"!=typeof h||(h+=1),h===l.FEEDBACK_SHOW_FLAG&&(t.index30=h),S||I||(S=(null==c?void 0:c.skuLevel)>1,I=!0);break;case l.searchModule.trySearch.type:i.log.info(l.MN+" handleItemListNew 词条推荐卡-试试搜类模块");break;case l.searchModule.sorryTitle.type:t.sorryTitleHeight=l.searchModule.sorryTitle.height,i.log.info(l.MN+" handleItemListNew 无结果/无高相关提示条模块");break;case l.searchModule.frozen.type:var d,p=t.groupHeadGuideVOV2,g=void 0===p?{}:p;g.longGroupHeadGuidePic=null==g?void 0:g.searchGroupHeadGuidePic,g.forbidRecommendItemList=null==g?void 0:g.skuList,g.forbidRecommendItemList=g.forbidRecommendItemList.map((function(e){return e.requestid=n,e})),g.globalRequestId=null==e?void 0:e.globalRequestId,g.searchResultCount=null==e?void 0:e.searchResultTotal,g.index=r;var x=null==g||null==(d=g.skuList)?void 0:d.length;i.log.info(l.MN+" 冷冻商品数量:",x);var y=x>l.FROZEN_SHOW_NUM;i.log.info(l.MN+" 冷冻折叠条首次是否展示:",y),t.groupHeadGuideVOV2=g,t.groupHeadGuideVOV2.jumpOptions=a,t.showSeeMoreBar=y,t.row=1,f=!0,x||(t.row=0),i.log.info(l.MN+" 冷冻商品首次展示行数:",t.row),delete g.skuList,delete g.searchGroupHeadGuidePic;break;case l.searchModule.searchGuide.type:var m;t.moduleName="srp_relatedquery",t.changeBg=!1,(null==(m=o[r+1])?void 0:m.type)===l.searchModule.guessLike.type&&(t.changeBg=!0),t.keyword=s,i.log.info(l.MN+" 风向标");break;case l.searchModule.guessLike.type:t.guessLikeHeight=l.searchModule.guessLike.height,t.increaseHeight=l.INTERVAL_VALUE,i.log.info(l.MN+" handleItemListNew 猜你喜欢");break;case l.searchModule.subject.type:case l.searchModule.sceneSubject.type:i.log.info(l.MN+" handleItemListNew 专题卡片,type: "+ +t.type),(0,u.parseSubjectItem)({subjectCardVO:t,scene:"col1",pageNum:v,requestId:n,extraLxParams:{keyword:s}});break;case l.searchModule.thhRec.type:break;default:t.type=l.searchModule.default.type}return t})).filter((function(e){return e}))),g(r)){i.log.info(l.MN+" hasFold 有折叠商品"),m=!0;var T=x?null==p?void 0:p.length:0,L=function(e,t){void 0===e&&(e=[]),void 0===t&&(t=0);for(var r=[],n=e;g(n);){var o,a=r.length>0?(null==(o=r[r.length-1])?void 0:o.endIndex)+1:t,s=n.findIndex((function(e,t){var r;return e.fold&&(null==(r=n[t+1])?void 0:r.fold)})),u=n.findIndex((function(e,t){var r;return e.fold&&!(null!=(r=n[t+1])&&r.fold)}));if(!(u>s&&u-1>=s))return i.log.error(l.MN+" handleFold 折叠错误，返回空对象"),[];var c={startIndex:s+a,endIndex:u+a};i.log.info(l.MN+" handleFold 折叠商品对象:",c),r.push(c),n=n.slice(u+1)}return r}(r,T),_=e.thhFoldText,k=void 0===_?"":_;L.length&&function(e,t,r,n){void 0===e&&(e=[]),void 0===t&&(t=[]),void 0===r&&(r=0),void 0===n&&(n="");for(var o=t.length,a=r,s=function(r){e.forEach((function(o,s,u){var c;if(s===(null==(c=t[r])?void 0:c.endIndex)-a){var d,p=t[r]||{},f=p.startIndex,h=p.endIndex;s===u.length-1?(e[f-1-a].foldNumber=f+"_"+h,e[f-1-a].foldHeight=l.FOLD_HEIGHT,n&&(e[f-1-a].thhFoldText=n),e[f-1-a].lastIndex=!0,i.log.info(l.MN+" setFoldBar :"+(f-1)+"的下方")):(e[s+1].foldNumber=f+"_"+h,e[s+1].foldHeight=l.FOLD_HEIGHT,e[f-1-a].nextIsFold=!0,e[f-1-a].skuItem&&(e[f-1-a].skuItem.nextIsFold=!0),n&&(e[s+1].thhFoldText=n),i.log.info(l.MN+" setFoldBar 折叠条在商品索引为:"+((null==(d=t[r])?void 0:d.endIndex)+1)+"的上方"))}}))},u=0;u<o;u++)s(u)}(r,L,T,k)}if(0===o)if(m){var b=function(e){void 0===e&&(e=[]);var t=e.findIndex((function(e){return e.type===l.searchModule.guessLike.type})),r=[],n=[],o=t+l.RESULT_FOLD_SPLIT_SCREEN;return-1!==t?(r=e.slice(0,o),n=e.slice(o)):r=e,{firstScreen:r,secondScreen:n}}(r);r=b.firstScreen,y=b.secondScreen}else{var E=function(e,t,r){var n=0;e.slice(0,l.RESULT_SPLIT_SCREEN).forEach((function(e){l.changeResultSplitScreen.forEach((function(t){t.typeList.includes(e.type)&&(t.matchNum+=1)}))})),l.changeResultSplitScreen.forEach((function(e){e.typeList.length===e.matchNum&&(e.child&&e.child.forEach((function(e){e.matchNum=0})),n+=e.increase),e.matchNum=0}));var o=t.oriSearchBannerObject,i=r.newPicSifts,a=r.newSearchBannerObject;(t.oriPicSifts.length||i.length)&&(n-=1),(o.picUrl||a.picUrl)&&(n-=1);var s=l.RESULT_SPLIT_SCREEN+n;return{firstScreen:e.slice(0,s),secondScreen:e.slice(s)}}(r,{oriPicSifts:c,oriSearchBannerObject:d},{newPicSifts:(null==e?void 0:e.picSifts)||[],newSearchBannerObject:(null==e?void 0:e.searchBanner)||{}});r=E.firstScreen,y=E.secondScreen}return{itemList:r,secondList:y,needUpdate:{isFold:m,existFrozenBar:f,index30:"number"!=typeof h?0:h,firstSkuIsSearch:S}}},exports.getTthLabelsInfo=function(e){var t=[];if(e.saleCountDesc&&t.push({volume:e.saleCountDesc}),e.priceDesc&&t.push({priceType:e.priceDesc}),e.v3Tags.length&&t.push({promotion:x(e)}),(e.topClickInfo||e.seckillInfoV2||e.recReasonV2VO)&&t.push({list:y(e)}),e.bottomTagInfo&&e.bottomTagInfo.thhSticker){var r=(e.bottomTagInfo||{}).thhSticker;t.push({assurance:r.deliveryTimeType+"-"+r.deliveryInfo})}return t},exports.handleFiltrate=function(e){void 0===e&&(e=[]);var t=[],r=e;if(e.length&&e.length>l.FILTRATE_ITEM_COUNT){var n=e.length-l.FILTRATE_ITEM_COUNT;t=e.slice(-n),r.splice(-n,n)}return{outerScreenPicSifts:t,picSifts:r}},exports.handleMiddleSkuSlice=function(e,t){var r;void 0===t&&(t=!1);var n={},o=(null==(r=e.newList[0].guessLikeSkuItemList)?void 0:r.length)||0,a=o-(t?l.SHOW_MIDDLE_SKU:l.SHOW_MIDDLE_SKU_WITHOUT_HISTORY);if(i.log.info(l.MN+" [handleMiddleSkuSlice] 中间页商卡截取数",a),o>l.SHOW_MIDDLE_SKU){var s,u=[];e.newList.forEach((function(e,t){u[t]=((null==e?void 0:e.guessLikeSkuItemList)||[]).slice(-a),e.guessLikeSkuItemList.splice(-a,a)}));var c=(null==(s=e.newList[0].guessLikeSkuItemList)?void 0:s.length)||0;u.forEach((function(e,t){e.reduce((function(e,r,n){return e["newCardData.newList["+t+"].guessLikeSkuItemList["+(n+c)+"]"]=r,e}),n)}))}return{outerScreenData:n,originSkuNum:o}},exports.handleMiddleSku=function(e,t){var r={};if(e.length>=8){for(var n=8;n<e.length;n++)r["oftenbuyCardData.skuItemList["+n+"]"]=e[n];t.forEach((function(e,t){r["rankCardData.guessLikeSkuItemList["+t+"]"]=e})),e.splice(8),t.splice(0)}else{for(var o=8-e.length,i=o;i<t.length;i++)r["rankCardData.guessLikeSkuItemList["+i+"]"]=t[i];t.splice(o)}return r},exports.handleOuterParams=function(e){var t={};try{return Object.keys(e).length&&(t=JSON.parse(decodeURIComponent(e)),i.log.info(l.MN+" [handleOuterParams] 外部传入搜索参数",t)),t}catch(e){return i.log.error(l.MN+"[handleOuterParams] 外部传入搜索参数解压失败",e),t}},exports.getInitalPreRenderProxyProps=function(){return{skuType:"search",dyKey:{normal:"gbc_grocery_exhibition_sku_card_row_normal_v2",tth:"gbc_grocery_exhibition_sku_card_row_search_thh"},strategies:{commonSkuCardReconstruction:"a"}}},exports.getInitalPreRenderData=function(){for(var e=[],t=0;t<l.RESULT_SPLIT_SCREEN;t++)e.push({isCacheData:!0,type:1,skuItem:{goodsElements:{topLeftTags:[{uniqueType:13,subType:2,text:"--",icon:"",extraInfoMap:{},styleMap:{iconType:"icon-miaosha"}}],beforeTitleTags:[{uniqueType:31,text:"--",extraInfoMap:{},styleMap:{imageWidth:"60",bcColor:"#FFE733",color:"#000",imageHeight:"30"}}],abovePriceReasonTags:[{uniqueType:52,text:"--",order:11,tagType:0,tagStyle:{textColorType:2},extraInfoMap:{},styleMap:{}}],priceColumnTags:[{uniqueType:80,text:"¥--",extraInfoMap:{},styleMap:{}}],titleBelowReasonTags:[{uniqueType:35,subType:1,text:"--",imageUrl:"",tagStyle:{textColorType:2},extraInfoMap:{reasonId:"15905"},styleMap:{},extraInfo:{userIconList:["","",""]}},{uniqueType:88,subType:1,text:"--",tagStyle:{textColorType:2},extraInfoMap:{reasonId:"710933"},styleMap:{},extraInfo:{userIconList:[]}}]},subStatus:!1,skuId:123456789e6+t,picUrl:"",sellingPointInfo:"",sellingPointInfoType:-1,skuTitle:{text:"--"},sellUnit:{text:"--"},sellButton:{text:"--",enable:!0,status:1},process:!1,v3Tags:[],buttonList:[{text:"--",enable:!0,status:1}],choiceEnable:!1,preSellDeliveryDate:{text:"--"},newSellPrice:{text:"¥--"},productPattern:1,productId:987654321e6+t,skuTitleInfoList:[null],bottomTagInfo:{},bottomTagInfoOf3ColList:{},type:1,fromSearchResult:!1,categoryId:0,orgPromotionPrice:0,showHighlight:!1,recommendedSku:!1,moduleSku:!1,skuLevel:1,skuSellStatus:3,spec:"--",whitePicUrl:"",itemSource:0},fold:!1});return e},exports.getOverrideItemListData=function(t,r){if(!t||!t.length)return null;if(!r||!r.length)return null;var n={},o=0;r.forEach((function(t,i){t&&(Object.assign(n,e({},l.ITEM_LIST_KEY+"["+o+"]",r[i])),o++)}));var i=l.RESULT_SPLIT_SCREEN-o;if(i>0)for(var a=0;a<i;a++)Object.assign(n,e({},l.ITEM_LIST_KEY+"["+(o+a)+"]",{}));return n},exports.handleLxReport=function(e,t,r,n){if(void 0===r&&(r={}),void 0===n&&(n={}),t)try{var o=function(e,t,r){var n,o=r,i=p.bidMap.find((function(t){return t.bid===e}))||{};return null==(n=i.reportKey)||n.reduce((function(e,r,n){if(i.dataKeys[n].includes(".")){var o=i.dataKeys[n].split(".").reduce((function(e,r){return e[r]||t[r]||{}}),{});e[r]=o}else e[r]="number"==typeof t[i.dataKeys[n]]?t[i.dataKeys[n]]:t[i.dataKeys[n]]||l.DEFAULT_VALUE;return i.decodeKey&&i.decodeKey.forEach((function(t){e[t]=decodeURIComponent(e[t])})),e}),o),{valLab:o,cid:i.cid||(3===t.status?f.lxCid.SEARCH_RESULT:f.lxCid.SEARCH_MIDDLE)}}(t,r,n),a=o.valLab,s=o.cid;d.default.$lxLog[e](t,a,{cid:s})}catch(e){i.log.error("handleLxReport error",e)}};var m=exports.jumpToOldFeedbackPage=function(e){return"a"!==e};exports.showFeedbackEntry=function(e){if(!e)return!1;var t=e.abTestResult,r=e.url,n=e.feedbackContentList;return m(t)?!!r:!!n&&!!n.length},exports.handleWordFiltrate=function(e){var t,r=Array.isArray(e),o=e;return r&&o.length&&o.forEach((function(e){e.type=a.EWordFiltrate.promotion})),!r&&null!=(t=o.name)&&t.text&&delete(o=[(0,n.default)({},o,{type:a.EWordFiltrate.festival,wordSiftId:o.id,wordSiftShowValue:o.name.text})])[0].name,o},exports.getLayerSkuList=function(e){return(e.slice(0,10)||[]).reduce((function(e,t){var r;return(null==t||null==(r=t.skuItem)?void 0:r.skuLevel)>1&&e.push(t.skuItem.skuId),e}),[])};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/5c32.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/5e1c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./1838.js");exports.__esModule=!0;var i=e(require("./c791.js")),o=t().yx_req("./5c4b.js");exports.default=new function(){this.methods={onPopDataChange:function(t){"FREE_ORDER"!==t.activityName&&(this.showDrawResult(),(0,o.dispatchShowLxData)(this,i.default))},showDrawResult:function(){var t=this,e=(new Date).getTime(),i=this.data.popData.endTime;i&&(this.resultCountTimeInterval||(this.resultCountTimeInterval=setInterval((function(){i>=(e=1e3*(e/1e3+1))?t.setData({resultNowTime:e}):(clearInterval(t.resultCountTimeInterval),t.resultCountTimeInterval=null,t.data.isPopupFlow?(0,o.toast)(o.TOAST_RESULT_TIMEOUT[0]):t.triggerEvent("timeout"),t.handleCloseDrawResultPop())}),1e3)))},handleCloseDrawResultPop:function(){this.data.isPopupFlow?(0,o.dispatchActiveClickActions)(this,i.default):this.triggerEvent("activeClick")},popFinish:function(){this.data.isPopupFlow?this.triggerEvent("popupAction",{type:o.PopupFlowAction.Finish}):this.triggerEvent("popFinish")}},this.data={},this.properties={show:{type:Boolean},popData:{type:Object,observer:function(t){this.onPopDataChange(t)}},isPopupFlow:{type:Boolean,value:!1},popupType:Number,popupData:Object,popupIndex:Number}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/5e1c.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/5f57.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,o=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.getNewSeason=r,exports.getSeason=p;var i=o(e().yx_req("./8e21.js")),s=e().yx_req("./3a6d.js"),t=e().yx_req("./009f.js"),n=e().yx_req("./a47a.js"),d=require("./008d.js");function p(e,o,t){var n,p,a,u;void 0===t&&(t={});var l=t,v=l.type,y=void 0===v?d.RequestType.FirstPaint:v,c=l.subType,k=void 0===c?0:c,m=l.poolIds,f=l.limit,g=void 0===f?d.firstLimit:f,I=l.offset,q=void 0===I?0:I,x=l.pageReqToken,S=l.usePageReqToken,T=void 0===S||S,R=l.modelType,P=l.priority,_=l.modelId,j=l.isRoutePrefetchNew,N=void 0===j?{}:j,b=(0,i.default)({poiIdStr:o.$poi.getPoiIdStr(),sceneType:"SEASON",type:y,usePageReqToken:T,limit:g,offset:q,pageReqToken:x,subType:k,modelType:R,modelId:_,priority:P},s.isRoutePrefetch,N),L=[],O={};try{L=e.skuListV1?JSON.parse(decodeURIComponent((null==e?void 0:e.skuListV1)||"")||"[]").map((function(e){return e.id})):JSON.parse(decodeURIComponent((null==e?void 0:e.skuList)||"")||"[]"),O.position0=JSON.parse(decodeURIComponent((null==e?void 0:e.position0)||"")||"{}"),O.position1=JSON.parse(decodeURIComponent((null==e?void 0:e.position1)||"")||"{}")}catch(e){L=[]}return r(b,{prioritySkuList:L,clickSkuId:null==e?void 0:e.skuId,poolIds:m,extra:{positionOne:1===(null==(n=O.position0)?void 0:n.skuFromType)&&""+(null==(p=O.position0)?void 0:p.skuId)||"",positionSecond:1===(null==(a=O.position1)?void 0:a.skuFromType)&&""+(null==(u=O.position1)?void 0:u.skuId)||""}})}function r(e,o){return(0,t.post)({url:"/list/newseason",params:e,body:o,setting:{domain:(0,n.getExhibitionDomain)()}})}exports.default={pagePath:"/subPackages/standardLanding/pages/season/index",callback:p};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/5f57.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/612a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0,exports.wxsAbout={filtrate:74,fastFiltrate:154,banner:144,bothFiltrate:228,filtrateBanner:function(e){return void 0===e&&(e=114),74+e},bothFBanner:function(e){return void 0===e&&(e=114),228+e}},exports.DEVIATION_VALUE=8,exports.guessSearchModule={sugPage:"sugPage",searchStartPage:"searchStartPage"},exports.FROZEN_PAGE_NAME="SEARCH",exports.SEARCH_HISTORY_KEY="searchHistory",exports.SEARCH_HISTORY_CONTENT_WIDTH="searchHistoryContentWidth",exports.TEMPLATE_SIX="gbc_grocery_exhibition_sku_type_six",exports.LOADING_TYPE="two_dot_center";var e=exports.PREFETCH_ERR_MESSAGE="路由预请求出错",t=exports.PREFETCH_ERR_POI_MESSAGE="NoPoiInfoOnRouter",r=exports.NO_PREFETCHED_DATA_ERROR="NoPreFetchedDataError",_=(exports.preFetchErrList=[r,t,e],exports.ITEM_LIST_KEY="itemList",exports.REC_LIST_KEY="recList",exports.paramsRelation={order:"order",aggregationRequestV2:"aggregationRequestV2",wordSiftId:"wordSiftId"},exports.updateData={get:"get",reset:"reset"},exports.METRIC_TAG="searchResult-newSearch-setData-done",exports.RESULT_SPLIT_SCREEN=6,exports.RESULT_FOLD_SPLIT_SCREEN=3,exports.searchModule={commodity:{type:1,height:320,ttHHeight:298},trySearch:{type:2,singleHeight:68,doubleHeight:142},sorryTitle:{type:3,height:86},frozen:{type:4,height:304,foldBarHeight:58,skuHeight:348},searchGuide:{type:6,height:228},guessLike:{type:7,height:66},subject:{type:9,height:343},sceneSubject:{type:10,height:343},thhRec:{type:11,height:170},default:{type:999,height:0}}),s=(exports.FROZEN_SHOW_NUM=3,[{typeList:[_.trySearch.type,_.sorryTitle.type],child:null,matchNum:0,increase:1},{typeList:[_.trySearch.type,_.guessLike.type],child:null,matchNum:0,increase:1},{typeList:[_.sorryTitle.type,_.guessLike.type],child:null,matchNum:0,increase:1}]);exports.changeResultSplitScreen=[{typeList:[_.trySearch.type,_.sorryTitle.type,_.guessLike.type],child:s,matchNum:0,increase:2}].concat(s,[{typeList:[_.frozen.type],child:null,matchNum:0,increase:-2}]),exports.SKU_TYPE="search",exports.uriMap={guessLike:"/search/guesssearchwords",search:"/search/v2",addCart:"/add/cart/recommend/search/page",hot:"/search/hotwords"},exports.userTips={poiAbout:"未获取到门店信息，请稍后重试",productName:"请输入商品名称"},exports.channelUrl={app:"igrocery://www.grocery.com/mmp?appId=gh_84b9766b95bc&targetPath=",meituan:"imeituan://www.meituan.com/mmp?appId=gh_84b9766b95bc&targetPath="},exports.SHOW_MIDDLE_SKU=7,exports.SHOW_MIDDLE_SKU_WITHOUT_HISTORY=8,exports.MIDDLE_SCROLL_DISTANCE=10,exports.FILTRATE_SCROLL_DISTANCE=3,exports.FILTRATE_WIDTH=136,exports.SKU_LIST_AREA_VOS="skuListAreaVOs",exports.CHANGE_COMPONENT_SHOW_TYPE="CHANGE_COMPONENT_SHOW_TYPE",exports.SKU_NEW_KEY="gbc_grocery_exhibition_sku_card_row_normal_v2",exports.SKU_KEY="gbc_grocery_exhibition_sku_card_row_search_v2",exports.SKU_TTH_KEY="gbc_grocery_exhibition_sku_card_row_search_thh",exports.TTH_WX_PROTOCOL="igrocery://www.grocery.com/mp?appId=wxecf23ac17039bf5d&path=",exports.TTH_APP_PROTOCOL="igrocery://www.grocery.com/mmp?appId=mmp_87dffc23944d&targetPath=",exports.TTH_MT_PROTOCOL="imeituan://www.meituan.com/mmp?appId=mmp_87dffc23944d&targetPath=",exports.LX_SCENE_SEARCH="searchSkuCard",exports.LX_SCENE_SEARCH_REC="searchRecCard",exports.LX_SCENE_NEW_TAB_REC="newTabRec",exports.LX_SCENE_TAB_REC="tabRec",exports.NEW_LX_SCENE_SEARCH="newSearchSkuCard",exports.NEW_LX_SCENE_SEARCH_REC="newSearchRecCard",exports.LX_SCENE_SEARCH_TTH="searchTth",exports.FILTRATE_ITEM_COUNT=8,exports.MT_YX_SEARCH_PAGE="mtYxSearchPage",exports.MN="[searchResult]",exports.FEEDBACK_TIME=5e3,exports.FEEDBACK_SHOW_FLAG=30,exports.HOT_SCROLL_DISTANCE=3,exports.HOT_OFFSET=2,exports.pageType={init:0,middleNoFocus:1,middleAndFocus:2,result:3},exports.PENDANT_HIDE_TIME=1500,exports.BACK_TO_TOP_DISTANCE=540,exports.THROTTLE_TIME=200,exports.DEFAULT_VALUE="-999",exports.DEFAULT_NAVIGATOR_HEIGHT=128,exports.DEFAULT_ADD_CART_BAR_HEIGHT=108,exports.JUDGE_TOTAL=30,exports.MAX_WORD_LENGTH=22,exports.WORD_SLICE_LENGTH=8,exports.SUG_SHOW_NUM=10,exports.OLD_HISTORY_SHOW_NUM=10,exports.HISTORY_SHOW_NUM=15,exports.MAX_HOT_WORD_LENGTH=18,exports.skuNavTabName={synthesize:"synthesize",volume:"volume",price:"price"},exports.tagSelectObj={synthesize:{name:"综合",value:1},volume:{name:"销量",value:2},price:{name:"价格",value:3}},exports.orderValue={volume:0,increasePrice:1,decreasePrice:2,relevant:3,newProduct:4},exports.INTERVAL_VALUE=0,exports.FOLD_HEIGHT=85,exports.SUG_HISTORY_ICON="https://p0.meituan.net/ingee/7ffb569020874acde8a720cd3c14b9e42019.png",exports.SUG_SKU_ICON="https://img.meituan.net/groceryapi/e524ed6fbb59da5aacab85b53ecb82762658.png",exports.JUMP_TO_SKU_DETAIL_MODULE_FROM_VALUE=19,exports.REFRESH_KEY="EXHIBITION_SEARCH",exports.SEARCH_ERROR_CODE_TIME=5e3,exports.PAGE_FROM="yx",exports.RETURN_TOP_WAIT_TIME=1e3,exports.VOICE_HOT_WORDS_MAX=4,exports.NEW_VOICE_HOT_WORDS_MAX=3;
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/612a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/633f.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../@babel/runtime/helpers/defineProperty"),p=require("../../@babel/runtime/helpers/typeof"),t=require("./_api.js").qw.getApp,e=t().yx_req("./7ad3.js"),n=t().yx_req("./1838.js");exports.__esModule=!0;var i=n(t().yx_req("./9af8.js")),a=n(t().yx_req("./8e21.js")),u=t().yx_req("./2ed2.js"),r=t().yx_req("./6130.js"),s=t().yx_req("./0865.js"),l=require("./35aa.js"),c=function(o,t){if(o&&o.__esModule)return o;if(null===o||"object"!=p(o)&&"function"!=typeof o)return{default:o};var e=function(o){if("function"!=typeof WeakMap)return null;var p=new WeakMap,t=new WeakMap;return function(o){return o?t:p}(o)}(t);if(e&&e.has(o))return e.get(o);var n={__proto__:null},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in o)if("default"!==a&&{}.hasOwnProperty.call(o,a)){var u=i?Object.getOwnPropertyDescriptor(o,a):null;u&&(u.get||u.set)?Object.defineProperty(n,a,u):n[a]=o[a]}return n.default=o,e&&e.set(o,n),n}(require("./de9a.js")),d=t().yx_req("./ec3a.js"),h=t().yx_req("./dac4.js"),P=require("./d61a.js"),f=require("./a48f.js"),g=require("./6eed.js"),m=require("./e9e9.js"),v=require("./117f.js"),y=require("./0dec.js"),D=require("./9761.js"),S=require("./e396.js"),T=require("./93bc.js"),I=require("./6ccc.js"),_=require("./de41.js"),w=require("./4050.js"),L=require("./a8a4.js"),O=require("./7fc2.js"),x=require("./9bb2.js"),C=require("./88ac.js");var k=[g.radioRefund,m.flyRedPackage,v.activityPopup,y.springFestivalShake,D.vMarketSku,S.maicaiqian,T.monthCard,_.prePayment,I.shareSkuPop,w.seckillSku,L.newUserFreeGoods,O.sellOut,x.cashBack,C.rookieBack],N="[popup][sender]",E=t(),b=-999,j=exports.PopupSender=function(){function p(){this.created=function(){var o=this;c.default.init(this),this.allCloseObj=P.allCloseObj,this.popLogics=(0,d.deepclone)(k),this.popupController={},["selectComponent","toast","goCentLanding","goLandingPage","showPopByRender","OnePicPop","openPop","popFinish","refresh"].forEach((function(p){o.popupController[p]=o[p].bind(o)}));for(var p=0;p<(null==(t=this.popLogics)?void 0:t.length);p++){var t,e;((null==(e=this.popLogics)?void 0:e[p])||{}).popupController=this.popupController}this.popupStartTimes=Date.now()},this.attached=function(){this.triggerEvent("asyncPopupSenderAttached");var o,p,t,e=(0,d.getSceneId)();P.autoPop.includes(e)?(this.showPopupByScenebindthis=this.showPopupByScene.bind(this),E.$poi.getPoiIdStr()||E.$poi.getPoiId()?this.showPopupByScenebindthis():null==E||null==(o=E.$event)||o.once(null==E||null==(p=E.$event)||null==(t=p.CONTANTS)?void 0:t.POI_ON_UPDATED,this.showPopupByScenebindthis),u.log.info(N+"attached AutoPop",e)):u.log.info(N+"attached notAutoPop",e)},this.detached=function(){var o,p,t;null!=this&&this.showPopupByScenebindthis&&(null==E||null==(o=E.$event)||o.off(null==E||null==(p=E.$event)||null==(t=p.CONTANTS)?void 0:t.POI_ON_UPDATED,null==this?void 0:this.showPopupByScenebindthis))},this.pageLifetimes={hide:function(){this.isPageHide=!0}},this.methods={handlePopupAction:function(o){c.default.handlePopupAction(o)},safeSetData:function(o,p){var t=this;for(var e in o)Object.prototype.hasOwnProperty.call(o,e)&&void 0===o[e]&&(delete o.key,u.log.error("[safeSetData]:keyValue undefined",e));return new Promise((function(e,n){try{t.setData(o,(function(){p&&p(),e()}))}catch(o){n(o)}}))},init:function(o){if(void 0===o&&(o={}),o.method&&this[o.method])return this[o.method](o.args)},setOnLoadTime:function(o){this.pageOnLoadTime=o},setStrategy:function(o){this.abStrategy=o},setSceneId:function(o){this.sceneId=o||(0,d.getSceneId)()},showPopupByScene:function(o){var p,t=this;if(void 0===o&&(o={}),this.setSceneId(null==(p=o)?void 0:p.sceneId),this.sceneId!==P.SCENEID.none)return(0,l.fetchPopup)(o).then((function(p){t.showPopupWithData(p,o)}));u.log.info(N+"no sceneId",this.sceneId)},showPopupWithData:function(o,p){this.setSceneId(null==p?void 0:p.sceneId),this.setPopData(o),this.showPop()},setPopData:function(o){var p,t=this;if(o){u.log.info(N+" showPopupByScene",this.sceneId,o);var e=(null==(p=o.popups)?void 0:p[0])||{};this.originalPopupData=(0,a.default)({},e,{traceid:o.M_TraceId}),this.trafficTrackInfo=e.trafficTrackInfo||{},this.materialTrackInfo=e.materialTrackInfo||{},this.trackInfo=e.trackInfo||{},this.popupPoiIdStr=o.poiIdStr||"",this.popupType=null==e?void 0:e.popupType,this.popupDataFrom=(null==e?void 0:e.popupDataFrom)||1,this.newPopup=(null==e?void 0:e.newPopup)||!1,this.mtTaskId=null==e?void 0:e.taskId,this.styleType=null==e?void 0:e.styleType,this.traceid=o.M_TraceId,this.popupData=(1===this.popupDataFrom?null==e?void 0:e.popups:null==e?void 0:e.userDefinedData)||{};var n=(o.popups&&o.popups[0]||{}).popupId;"number"==typeof(void 0===n?"":n)&&(this.popupData.popupId=null==e?void 0:e.popupId),null!=e&&e.popupName&&(this.popupData.popupName=null==e?void 0:e.popupName),this.popupData.sceneId=this.sceneId,this.popupData.trafficTrackInfo=this.trafficTrackInfo,this.popupData.materialTrackInfo=this.materialTrackInfo,this.popupData.trackInfo=this.trackInfo,1===this.popupDataFrom&&null!=e&&e.popups&&this.popupData.forEach((function(o){t.newPopup&&(o.jumpUrl=o.jumpUrl||(null==e?void 0:e.jumpUrl),o.maxLength=(null==e?void 0:e.popups.length)-1)})),this.setPopDataDone=!0}},getPopupPoi:function(){return this.popupPoiIdStr||""},refreshPopupByLogin:function(){var o=this;return(0,i.default)(e.mark((function p(){var t,n,i,a,s,c,P;return e.wrap((function(p){for(;;)switch(p.prev=p.next){case 0:return p.next=2,(0,r.getRiskParams)();case 2:return i=p.sent,p.next=5,(0,l.getPopupByScene)({sceneId:o.sceneId||(0,d.getSceneId)(),poiId:E.$poi.getPoiId(),poiIdStr:E.$poi.getPoiIdStr(),filterType:h.popupLogger.getFilter(),popupTypes:[o.popupType],riskParams:JSON.stringify(i),pageAccessId:(0,d.getPageAccessId)()});case 5:return a=p.sent,u.log.info(N+"refreshPopupByLogin",o.sceneId,a),s=(null==a||null==(t=a.popups)?void 0:t[0])||{},c=null==s?void 0:s.popups,P=null==s?void 0:s.popupType,(null!=c&&c.length||null==(n=o.popupData)||!n.length)&&P===o.popupType||(o.popChanged=!0,o.popupData.popupBlocked=!0),null!=s&&s.popupId&&(c.popupId=null==s?void 0:s.popupId),null!=s&&s.popupName&&(c.popupName=null==s?void 0:s.popupName),null!=c&&c.length&&(o.popupData=c),p.abrupt("return",o.popupData.popupBlocked);case 15:case"end":return p.stop()}}),p)})))()},showPop:function(){var o=this;return(0,i.default)(e.mark((function p(){var t,n,i;return e.wrap((function(p){for(;;)switch(p.prev=p.next){case 0:if(o.popupData){p.next=4;break}return u.log.info(N+"noPop:没有下发数据"),o.noPop(),p.abrupt("return");case 4:if(o.popupType||o.newPopup){p.next=8;break}return u.log.info(N+"noPop:下发数据异常"),o.noPop(),p.abrupt("return");case 8:if(u.log.info(N+"showPop",o.popupData,o.popupType),o.sceneId===P.SCENEID.index&&o.abStrategy&&(null==(t=E.$cat)||t.reportCustomMetrics(P.YXReportTarget.REQ_SUCCESS_TIME,Date.now()-o.pageOnLoadTime,{needPoi:"a"===o.abStrategy})),h.popupLogger.popuped(o.popupType),1!==o.popupDataFrom||!o.newPopup&&!c.popupFlowWhiteList.includes(o.popupType)){p.next=15;break}return o.setData({isPopupFlow:!0}),c.default.startPopupFlow(o.originalPopupData,o.sceneId),p.abrupt("return");case 15:o.setData({isPopupFlow:!1}),o.startPop({}),1===o.popupDataFrom?((i=null==(n=o.popLogics)?void 0:n.find((function(p){return p.popupType===o.popupType})))&&i.startPop&&(u.log.info(N+"popStart:已获取当前弹窗"),o.currentPopup=i,i.startPop(o.popupData,{styleType:o.styleType})),o.currentPopup||(u.log.info(N+"noPop:获取不到当前弹窗"),o.noPop(),o.popFinish())):o.safeSetData({showPromotionPop:!0,popData:o.popupData},(function(){try{var p;null==(p=E.$cat)||p.reportCustomMetrics("mkt_home_pop",1,{type:"mkt_pop_set_data"})}catch(o){u.log.error(N+" 营销弹窗次数上报失败 "+o)}setTimeout((function(){o.popupMounted||(u.log.error(N+" 营销弹窗5s内没有弹出 "+o.popupData.popupName),o.safeSetData({showPromotionPop:!1,popData:{}}),o.noPop())}),5e3)}));case 18:case"end":return p.stop()}}),p)})))()},activeClick:function(o){var p=this;return(0,i.default)(e.mark((function t(){var n,i;return e.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(u.log.info(N+"activeClick",null==p?void 0:p.popupType,null==p||null==(n=p.currentPopup)?void 0:n.name),p.currentPopup){t.next=6;break}return u.log.info(N+"noPop:获取不到当前弹窗"),p.noPop(),p.popFinish(),t.abrupt("return");case 6:if(null!=E&&E.isLogin()||null!=p&&null!=(i=p.currentPopup)&&i.notNeedLogin){t.next=11;break}return t.next=9,null==E?void 0:E.$login.login().then((function(){p.refreshPopupByLogin()}));case 9:t.next=12;break;case 11:p.currentPopup.activeClick(o,{isLoginPopupChanged:p.popChanged});case 12:case"end":return t.stop()}}),t)})))()},startPop:function(o){u.log.info(N+"startPop",{popupType:this.popupType,popupData:this.popupData,ext:o}),this.triggerEventProxy("startPop",{popupType:this.popupType,popupData:this.popupData,ext:o})},popFinish:function(o){var p;this.sceneId===P.SCENEID.index&&(null==(p=E.$cat)||p.reportCustomMetrics(P.YXReportTarget.POPUP_SHOWN,this.popupShown?1:0)),u.log.info(N+"popFinish",{popupType:this.popupType,popupData:this.popupData,ext:o}),this.closePop(),this.triggerEventProxy(P.PopupFlowAction.Finish,{popupType:this.popupType,popupData:this.popupData,ext:o}),(0,l.reportBannerData)({dataType:P.BANNER_STATUS.CLOSE,taskId:this.mtTaskId})},popShown:function(o){var p,t;if(u.log.info("<popupSender>popShown",null==this?void 0:this.popupType,null==this||null==(p=this.currentPopup)?void 0:p.name),!this.currentPopup)return u.log.info("<popupSender>noPop:获取不到当前弹窗"),this.noPop(),void this.popFinish();null==(t=this.currentPopup)||t.popShown(o)},willGoLandPage:function(o){if(!this.currentPopup)return u.log.info(N+"noPop:获取不到当前弹窗"),this.noPop(),void this.popFinish();this.currentPopup.willGoLandPage(),u.log.info(N+"willGoLandPage",{popupType:this.popupType,popupData:this.popupData,ext:o}),this.triggerEventProxy("willGoLandPage",{popupType:this.popupType,popupData:this.popupData,ext:o})},noPop:function(){var o;this.triggerEventProxy(P.PopupFlowAction.No),null==E||null==(o=E.$lxLog)||o.mv(P.LX_BIDS_POPUPS.NO_POP,{scene_id:this.sceneId})},triggerEventProxy:function(o,p){void 0===o&&(o=""),void 0===p&&(p={}),this.triggerEvent(o,p),null==E||E.$event.emit("popupSender_"+o,p)},handlePopFinish:function(o){if(!this.currentPopup)return u.log.info(N+"noPop:获取不到当前弹窗"),this.noPop(),void this.popFinish(o,!0);this.currentPopup.popFinish(o,!0)},tryPopNewCustomer:function(){u.log.info(N+"tryPopNewCustomer",P.SCENEID.newUser),this.showPopupByScene({sceneId:P.SCENEID.newUser})},tryPopMaicaiqian:function(){u.log.info(N+"tryPopMaicaiqian"),this.showPopupByScene({sceneId:P.SCENEID.index,popupTypes:[S.maicaiqian.popupType]})},dealShareSkuPop:function(o){var p=(null==o?void 0:o.popups[0])||{};this.popupData=null==p?void 0:p.popups,this.popupType=null==p?void 0:p.popupType,this.showPop()},OnePicPop:function(o){u.log.info(N+"OnePicPop"),this.showPopByRender((0,f.OnePicPop)(o))},showPopByRender:function(o){u.log.info(N+"showPopByRender"),this.safeSetData((0,a.default)({},this.allCloseObj,{showRender:!0,renderData:o}))},openPop:function(p,t){u.log.info(""+N+p,t),this.safeSetData((0,a.default)({},this.allCloseObj,o(o({},p,!0),"popData",t)))},closePop:function(){var o,p,t,e,n=this;u.log.info(N+"closePop",this.allCloseObj),null==(o=E.$cat)||o.reportCustomMetrics(P.YXReportTarget.CLOSEPOP,1,{status:"start",popupType:(null==(p=this.currentPopup)?void 0:p.popupType)||0,popupName:(null==(t=this.currentPopup)?void 0:t.name)||"",uuid:null==E?void 0:E.$uuid,path:(null==E||null==(e=E.page())?void 0:e.route)||""}),this.safeSetData(this.allCloseObj,(function(){var o,p,t,e;u.log.info(N+"closePop-SUCCESS",n.allCloseObj),null==(o=E.$cat)||o.reportCustomMetrics(P.YXReportTarget.CLOSEPOP,1,{status:"end",popupType:(null==(p=n.currentPopup)?void 0:p.popupType)||0,popupName:(null==(t=n.currentPopup)?void 0:t.name)||"",uuid:null==E?void 0:E.$uuid,path:(null==E||null==(e=E.page())?void 0:e.route)||""})}))},closeRatioRefundPop:function(){this.toast(this.data.ratioRefundToast),this.closePop()},timeout:function(){this.toast(P.TOAST_RESULT_TIMEOUT[this.popType]||P.TOAST_RESULT_TIMEOUT[0])},toast:function(o){E&&E.page()&&"function"==typeof E.page().toast&&o&&E.page().toast(o)},refresh:function(){null==E||E.$event.emit(E.$event.CONTANTS.RELOAD_HOME_AND_MIRCO,E.$poi.getPoiIdStr()||E.$poi.getPoiId()),u.log.info(N+" refresh")},goCentLanding:function(){u.log.info(N+"goCentLanding"),this.willGoLandPage(),null==E||E.$router.goto("igrocery://www.grocery.com/centBuy")},goLandingPage:function(o,p){void 0===p&&(p={}),u.log.info(N+"gotoUrl:",o),this.willGoLandPage(),o&&(null==E||E.$router.goto(o,p))},tryPopGrouperLanding:function(){u.log.info(N+"tryPopGrouperLanding"),this.showPopupByScene({sceneId:P.SCENEID.grouperLanding,popupTypes:[D.vMarketSku.popupType]})},ratioRefundAtAttached:function(){u.log.info(N+"ratioRefundAtAttached"),this.showPopupByScene({sceneId:P.SCENEID.index,popupTypes:[g.radioRefund.popupType]})},genLxParams:function(o){var p=this.trafficTrackInfo||{},t=p.trafficType,e=p.trafficStrategy,n={popup_type:this.popupType||"-999",scene_id:this.popupData.sceneId,resource_id:this.popupData.popupId||"-999",resource_name:this.popupData.popupName||"",traffic_strategy_name:e||"",moudle_trace_type:t||b},i={};return(0,s.isNotEmptyObject)(o)&&(i=o),i.toast_name||u.log.error(N+" 营销弹窗 没有设置子弹窗名称!"),(0,a.default)({},n,i)},promotionPopupStart:function(o){var p;u.log.info(N+" 营销弹窗 promotionPopupStart"),null==E||null==(p=E.$lxLog)||p.mv(P.LX_BIDS_POPUPS.POP_START,this.genLxParams({toast_name:this.popupData.popupName||"-999"}))},promotionPopupMounted:function(o){var p;this.popupMounted=!0;var t=o.detail||{},e=t.name,n=t.newLX,i=this.genLxParams({toast_name:e});if(this.triggerEventProxy(P.PopupFlowAction.Show),null==E||null==(p=E.$lxLog)||p.mv(P.LX_BIDS_POPUPS.POP_SHOW,i),n){var r,s,l,d,h,f,g,m,v,y=(0,c.genNewPopupLxParams)({popupData:(0,a.default)({},this.popupData,{resourceName:(null==(r=this.originalPopupData)?void 0:r.resourceName)||"-999",resourceId:(null==(s=this.originalPopupData)?void 0:s.resourceId)||b,popupClass:(null==(l=this.originalPopupData)?void 0:l.popupClass)||b,title:(null==(d=this.originalPopupData)?void 0:d.title)||"-999",subTitle:(null==(h=this.originalPopupData)?void 0:h.subTitle)||"-999",confirmText:(null==(f=this.originalPopupData)?void 0:f.confirmText)||"-999"}),sceneId:this.popupData.sceneId,ext:(0,a.default)({},i,o.detail||{},{resource_id:(null==(g=this.originalPopupData)?void 0:g.resourceId)||"-999",resource_name:(null==(m=this.originalPopupData)?void 0:m.resourceName)||b,traceid:this.traceid})});null==E||null==(v=E.$lxLog)||v.mv(P.LX_BIDS_NEWPOPUPS.POP_SHOW,y)}u.log.info(N+" 营销弹窗 promotionPopupMounted",e)},promotionPopupCompMounted:function(){try{var o,p;this.isPageHide&&(null==(p=E.$cat)||p.reportCustomMetrics("mkt_home_pop",1,{type:"page_hide_before_pop_mouted"})),null==(o=E.$cat)||o.reportCustomMetrics("mkt_home_pop",Date.now()-this.popupStartTimes,{type:"pop_mouted_times"})}catch(o){u.log.info(N+"营销弹窗上报失败",o)}},promotionPopupClick:function(o){var p,t=o.detail||{},e=t.name,n=t.newLX,i=this.genLxParams({toast_name:e});if(null==E||null==(p=E.$lxLog)||p.mc(P.LX_BIDS_POPUPS.POP_CLICK,i),n){var r,s,d,h,f,g,m,v,y,D=(0,c.genNewPopupLxParams)({popupData:(0,a.default)({},this.popupData,{resourceName:(null==(r=this.originalPopupData)?void 0:r.resourceName)||"-999",resourceId:(null==(s=this.originalPopupData)?void 0:s.resourceId)||b,popupClass:(null==(d=this.originalPopupData)?void 0:d.popupClass)||b,title:(null==(h=this.originalPopupData)?void 0:h.title)||"-999",subTitle:(null==(f=this.originalPopupData)?void 0:f.subTitle)||"-999",confirmText:(null==(g=this.originalPopupData)?void 0:g.confirmText)||"-999"}),sceneId:this.popupData.sceneId,ext:(0,a.default)({},i,o.detail||{},{resource_id:(null==(m=this.originalPopupData)?void 0:m.resourceId)||"-999",resource_name:(null==(v=this.originalPopupData)?void 0:v.resourceName)||b,traceid:this.traceid})});null==E||null==(y=E.$lxLog)||y.mc(P.LX_BIDS_NEWPOPUPS.POP_CLICK,D)}u.log.info(N+" 营销弹窗 promotionPopupClick",e),(0,l.reportBannerData)({dataType:P.BANNER_STATUS.CLICK,taskId:this.mtTaskId})},promotionPopupNext:function(o){var p,t,e=(null==(p=o.detail)?void 0:p.name)||"";null==E||null==(t=E.$lxLog)||t.mc(P.LX_BIDS_POPUPS.POP_NEXT,this.genLxParams({toast_name:e})),u.log.info(N+" 营销弹窗 promotionPopupNext",e)},promotionPopupGoto:function(o){var p,t=o.detail||{},e=t.name,n=void 0===e?"":e,i=t.gotoUrl,a=void 0===i?"":i;null==E||null==(p=E.$lxLog)||p.mc(P.LX_BIDS_POPUPS.POP_JUMP,this.genLxParams({toast_name:n,url:a})),this.triggerEventProxy("willGoLandPage",{popupType:this.popupType,popupData:this.popupData}),u.log.info(N+" 营销弹窗 promotionPopupGoto",n)},promotionPopupFinish:function(o){var p,t,e=(null==(p=o.detail)?void 0:p.name)||"";null==E||null==(t=E.$lxLog)||t.mc(P.LX_BIDS_POPUPS.POP_FINISH,this.genLxParams({toast_name:e})),u.log.info(N+" 营销弹窗 promotionPopupFinish",e),this.popFinish({})},promotionPopupClose:function(o){var p,t=(o.detail||{}).name,e=this.genLxParams({toast_name:t});null==E||null==(p=E.$lxLog)||p.mc(P.LX_BIDS_POPUPS.POP_CLOSE,e),u.log.info(N+" 营销弹窗 promotionPopupClose",t)},promotionPopupNoPop:function(){u.log.info(N+" 营销弹窗 noPop"),this.noPop()}},this.data=(0,a.default)({},P.allCloseObj,{renderData:null,popData:null}),this.properties={route:{type:String,value:""}}}return p.prototype.ready=function(){this.triggerEventProxy("onReady")},p}();exports.default=new j;
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/633f.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/634b.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=e().yx_req("./7ad3.js"),t=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.fetchMoreRanks=function(e){return p.apply(this,arguments)},exports.fetchRankListData=u,exports.getRankListSkuListBody=i;var a=t(e().yx_req("./9af8.js")),n=e().yx_req("./009f.js"),o=require("./1b5a.js"),s=t(e().yx_req("./8fba.js"));function i(r){void 0===r&&(r={});var t=r,a=t.type,n=t.themeId,i=t.tabId,u=void 0===i?0:i;return{poiIdStr:e().$poi.getPoiIdStr(),type:a,themeId:n,tabId:u,drawCard:!0,skuIds:(0,o.getSkuIdList)(r),needConfigurationTemplateKey:!0,villagerVersionMode:null==s.default?void 0:s.default.getVillagerVersionMode(),requestFrom:0}}function u(e){return d.apply(this,arguments)}function d(){return(d=(0,a.default)(r.mark((function e(t){var a;return r.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=i(t),e.abrupt("return",(0,n.get)({url:"/poi/"+a.poiIdStr+"/sku/board",params:a,setting:{traceIdFilter:!0},reportUrl:"sku/board"}));case 2:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function p(){return(p=(0,a.default)(r.mark((function e(t){return r.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",(0,n.get)({url:"/poi/"+(t.poiIdStr||t.poiId)+"/board/"+t.boardType+"/recommend/v2",params:t,reportUrl:"board/recommend"}));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}exports.default={pagePath:"/subPackages/standardLanding/pages/rankList/index",callback:u};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/634b.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/6ccc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,o=e().yx_req("./1838.js");exports.__esModule=!0;var p=o(e().yx_req("./8e21.js")),s=require("./1a16.js");exports.shareSkuPop=new s.PopLogic({popupType:19,name:"团长分享弹窗",atcionList:[{name:"团长分享弹窗",showPop:function(e){this.popupController.openPop("showShareSkuPop",(0,p.default)({},e))},activeClick:function(){this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/6ccc.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/6eed.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),o=e().yx_req("./1838.js");exports.__esModule=!0;var r=o(e().yx_req("./9af8.js")),p=e().yx_req("./2ed2.js"),i=e().yx_req("./6130.js"),a=require("./1a16.js"),n=require("./0e73.js"),s=require("./d61a.js"),c=e();exports.radioRefund=new a.PopLogic({popupType:3,name:"下单比例返弹窗",atcionList:[{name:"下单比例返-新人比例反弹窗",showPop:function(e){var t;3==+(null==(t=e.ext)?void 0:t.calculateTaskStatus)?this.popupController.showPopByRender(function(e){var t;return a.PopCreater.createRender(a.PopCreater.createImg({size:{width:640,height:790},url:e.bgPic||"https://img.meituan.net/groceryapi/72ac68714797833dea3889390878cb87939764.png",tapEvent:"activeClick"}),a.PopCreater.createView({size:{width:640,height:120},position:{x:0,y:-36},mode:"baseline",content:[a.PopCreater.createText({content:(null==(t=e.ext)?void 0:t.rewardValue)/100||"0",color:"#FFF3D7",fontsize:120,fontWeight:600,textClass:"relative"}),a.PopCreater.createText({content:"元",color:"#FFF3D7",fontsize:48,textClass:"relative",position:{y:-4}})]}))}(e)):this.popupController.OnePicPop(e)},activeClick:function(e,o){var a=this;return(0,r.default)(t.mark((function e(){var r,l,u,h,d,g,v;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(3!=+(null==(r=o.ext)?void 0:r.calculateTaskStatus)){e.next=24;break}return l={},e.prev=2,e.next=5,(0,i.getRiskParams)();case 5:l=e.sent,e.next=11;break;case 8:e.prev=8,e.t0=e.catch(2),p.log.error("[popup][sender] 获取风控参数失败 "+e.t0);case 11:return e.prev=11,e.next=14,(0,n.reportCouponStatus)({userTaskId:(null==(u=o.ext)?void 0:u.userTaskId)||"",riskCheckModel:l});case 14:1===(h=e.sent).status?a.popupController.goLandingPage("igrocery://www.grocery.com/checkIn/exchange"):h&&h.message&&(a.popupController.toast(h.message),a.popFinish()),e.next=22;break;case 18:e.prev=18,e.t1=e.catch(11),a.popupController.toast("红包稍后将自动发放至账户"),a.popFinish();case 22:e.next=35;break;case 24:return e.prev=24,e.next=27,(0,n.getUserRights)({poiId:c.$poi.getPoiId(),poiIdStr:c.$poi.getPoiIdStr(),popType:4});case 27:d=e.sent,g=d.newUser,d.popup,d.radioRefund?a.nextPop():g?(a.popupController.toast("您已领取过活动哦，快去完成任务吧"),a.popupController.refresh(),a.popFinish()):(v=o.toast,a.popupController.toast(v||s.TOAST_NOT_NEWSER_RADIO),a.popFinish()),e.next=35;break;case 32:e.prev=32,e.t2=e.catch(24),p.log.error("[popup][sender]下单比例返getUserRights失败 "+e.t2);case 35:case"end":return e.stop()}}),e,null,[[2,8],[11,18],[24,32]])})))()}},{name:"下单比例返-九宫格弹窗",showPop:function(e){this.popupController.openPop("showDrawPop",e)},activeClick:function(e,t){if(p.log.info("<pop 比例返中奖结果>",t),t.valid){var o=t.activityType,r=t.activityId;(0,n.doRatioRefund)({poiId:c.$poi.getPoiId(),poiIdStr:c.$poi.getPoiIdStr(),activityType:o,activityId:r}),this.popupController.refresh(),this.nextPop({activityType:o})}else this.popupController.toast(t.toast||"很遗憾没有中奖，下次加油哦～"),this.popFinish()}},{name:"下单比例返-抽奖结果弹窗",showPop:function(e){1===e.activityType?this.popupController.openPop("showRatioRefund",e):this.popupController.openPop("showDrawResultPop",e)},activeClick:function(e,t){var o=t.jumpUrl;o&&this.popupController.goLandingPage(o),this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/6eed.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/7069.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,i=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.getOftenBuy=l;var o=i(e().yx_req("./8e21.js")),r=e().yx_req("./3a6d.js"),t=i(e().yx_req("./8fba.js")),a=e().yx_req("./2ed2.js"),n=e().yx_req("./009f.js"),d=e().yx_req("./a47a.js");function l(e,i,l){void 0===l&&(l={});var u=l,s=u.limit,p=void 0===s?6:s,c=u.offset,f=void 0===c?0:c,g=u.pageReqToken,S=u.orderBy,v=void 0===S?0:S,m=u.filterSellOut,y=void 0!==m&&m,x=u.isRoutePrefetchNew,k=void 0===x?{}:x,q=u.hasPriorSkuIdList,_=void 0===q||q,M=u.comboDetailScene,P=void 0===M?"OFTEN_BUY_LIST":M,b=u.filterBarType,j=(0,o.default)({poiIdStr:i.$poi.getPoiIdStr(),comboDetailScene:P,usePageReqToken:!0,pageReqToken:g,orderBy:v,filterBarType:b,filterSellOut:y,pageFrom:null==e?void 0:e.pageFrom,villagerVersionMode:null==t.default?void 0:t.default.getVillagerVersionMode()},r.isRoutePrefetch,k),h=null!=e&&e.topSkusList?function(e){var i,o=e,r=0;do{i=o,o=decodeURIComponent(o),r++}while(o!==i&&r<5);return o}(null==e?void 0:e.topSkusList).split(",").map((function(e){return+e})):[],B={};try{B=JSON.parse(null==e?void 0:e.encodeMain2SimilarSkuMap)||{}}catch(i){a.log.warn("oftenbuyPage parse encodeMain2SimilarSkuMap error",null==e?void 0:e.encodeMain2SimilarSkuMap)}return function(e,i){return(0,n.post)({url:"/list/poi/"+e.poiIdStr+"/agg/recommend",params:e,body:i,setting:{domain:(0,d.getExhibitionDomain)()}})}(j,{priorSkuIdList:_?h:[],limit:p,exposedPit:f,encodeMain2SimilarSkuMap:_?B:{}})}exports.default={pagePath:"/subPackages/maicaiLanding/standardLanding/oftenBuy/index",callback:l};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/7069.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/7192.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("./_api.js").qw.getApp;exports.__esModule=!0;var e=a().yx_req("./2ed2.js");exports.image={imageLoad:function(a){this.imageLoadNub=(this.imageLoadNub||0)+1,e.log.info("[popup][imageLoad]",this.imageLoadNub," / ",this.data.renderData.imageNub),this.imageLoadNub>=this.data.renderData.imageNub&&(this.popShown(),this.imageLoadNub=0),this.popShown()}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/7192.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/77d5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=require("./4a2d.js"),d=["keyword","module_name"],i=["search.showText","moduleName"];exports.bidMap=[{bid:e.bidMv.noSku,cid:e.lxCid.SEARCH_RESULT,reportKey:d,dataKeys:i},{bid:e.bidMv.noSearchSku,cid:e.lxCid.SEARCH_RESULT,reportKey:d,dataKeys:i},{bid:e.bidMc.searchBoxClick,cid:e.lxCid.SEARCH_RESULT,reportKey:d,dataKeys:i},{bid:e.bidMc.defaultWord,cid:e.lxCid.SEARCH_MIDDLE,reportKey:d,dataKeys:["search.placeholder","moduleName"]},{bid:e.bidMc.clickFold,cid:e.lxCid.SEARCH_RESULT,reportKey:d,dataKeys:i},{bid:e.bidMc.clearHistory,cid:e.lxCid.SEARCH_MIDDLE,reportKey:["module_name"],dataKeys:["moduleName"]},{bid:e.bidMc.onClickClear,cid:null,reportKey:["module_name"],dataKeys:["moduleName"]},{bid:e.bidMc.middleBoxClick,cid:e.lxCid.SEARCH_MIDDLE,reportKey:["module_name"],dataKeys:["moduleName"]},{bid:e.bidMc.onShare,cid:null,reportKey:["module_name"],dataKeys:["moduleName"]},{bid:e.bidMc.middleBack,cid:e.lxCid.SEARCH_MIDDLE,reportKey:["module_name"],dataKeys:["moduleName"]},{bid:e.bidMv.defaultWord,cid:e.lxCid.SEARCH_MIDDLE,decodeKey:["keyword"],reportKey:[].concat(d,["requestid"]),dataKeys:["search.showText","moduleName","requestid"]},{bid:e.bidMc.wordFiltrate,cid:e.lxCid.SEARCH_RESULT,reportKey:[].concat(d,["requestid","button_name","button_type","button_index"]),dataKeys:["keyword","module_name","requestid","wordSiftShowValue","type","index"]},{bid:e.bidMc.festival,cid:e.lxCid.SEARCH_RESULT,reportKey:[].concat(d,["requestid","name","activity_id"]),dataKeys:["keyword","moduleName","requestid","wordSiftShowValue","wordSiftShowValue"]}];
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/77d5.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/7fc2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=require("./1a16.js");exports.sellOut=new e.PopLogic({popupType:22,name:"早截单弹窗",atcionList:[{name:"早截单弹窗",showPop:function(i){if(i.bgPic){var t=function(i){return e.PopCreater.createRender(e.PopCreater.createView({size:{width:624,height:455},position:{x:0,y:48}}),e.PopCreater.createImg({url:i.bgPic,size:{width:624,height:551},tapEvent:"activeClick",position:{x:0,y:48}}))}(i);this.popupController.showPopByRender(t)}},activeClick:function(e,i){var t=i.jumpUrl,o=void 0===t?"":t;o&&this.popupController.goLandingPage(o),this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/7fc2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/8733.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.init=function(){r.log.info("popupSender 预加载成功")};var r=e().yx_req("./2ed2.js");
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/8733.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/8844.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,i=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.getNormalSkuList=d,exports.service=void 0;var t=i(e().yx_req("./8e21.js")),r=e().yx_req("./009f.js"),o=e().yx_req("./a47a.js"),a=e().yx_req("./3a6d.js"),s=exports.service={getSimilarSku:function(e){return(0,r.post)({url:"/list/poi/"+(e.poiIdStr||e.poiId)+"/detail/recommend",params:e,body:{limit:30,offset:0},setting:{traceIdFilter:!0,domain:(0,o.getExhibitionDomain)()}})}};function d(e,i,r){void 0===r&&(r={});var o={title:"相似商品",serviceFuncName:"getSimilarSku",queryName:["skuId"]},d=r.isRoutePrefetchNew,p=void 0===d?{}:d,u=(0,t.default)({poiId:i.$poi.getPoiId()||e.poi_id,poi:i.$poi.getPoiId()||e.poi_id,poiIdStr:i.$poi.getPoiIdStr()||e.poi_id_str,detailScene:(null==e?void 0:e.detailScene)||"SIMILAR_RECOMMEND"},a.isRoutePrefetch,p);return o.queryName.forEach((function(i){u[i]=e[i]||""})),s[""+o.serviceFuncName](u)}exports.default={pagePath:"/subPackages/normal/pages/normalSkuList/index",callback:d};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/8844.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/88ac.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,a=e().yx_req("./1838.js");exports.__esModule=!0;var i=a(e().yx_req("./8e21.js")),t=require("./1a16.js"),s=e().yx_req("./ec3a.js"),n=require("./d61a.js");e(),exports.rookieBack=new t.PopLogic({popupType:24,name:"新人返场活动弹窗",atcionList:[{name:"新人返场活动弹窗",showPop:function(e){this.popupController.openPop("showVMarketSku",(0,i.default)({backgroundImage:"https://img.meituan.net/groceryapi/2dcdea28f29311a8ea02da7ae56fb000538919.png"},e,{btnText:"立即抢购",isShare:!1,activityName:"rookieBack",isRookieBack:!0}))},activeClick:function(e,a){if((0,s.getSceneId)()!==n.SCENEID.grouperLanding&&a.jumpUrl){var i,t,r,u,l,o,p,d,c=null==(i=e.detail)||null==(t=i.currentTarget)||null==(r=t.dataset)?void 0:r.index,k=null==(u=e.detail)||null==(l=u.currentTarget)||null==(o=l.dataset)?void 0:o.sku,g=a.jumpUrl;k&&g.indexOf("?")>-1&&(g+="&skuId="+((null==a||null==(d=a.skuBaseList[c])?void 0:d.skuId)||""));var v=[];if(null!=a&&null!=(p=a.skuBaseList)&&p.length)for(var h=0;h<(null==a?void 0:a.skuBaseList.length);h++){var f=null==a?void 0:a.skuBaseList[h];v.push(f.skuId)}this.popupController.goLandingPage(g)}else this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/88ac.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/88c9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var t=e().yx_req("./2ed2.js"),i=e().yx_req("./5c4b.js"),n={1:{url:"https://p0.meituan.net/mallimgs/c8684c0bec598bfd7ebdfc5c4da10909684205.png",height:496},2:{url:"https://p0.meituan.net/mallimgs/29aa3b2b322ae4be1c7e8ddad3887cae888884.png",height:675},3:{url:"https://p0.meituan.net/mallimgs/16bf6a8bbc86a09e24105a0da0fe45471058729.png",height:854}},o=e();exports.default=new function(){this.methods={showOnePercentPop:function(e){var i=this;try{var o,a;e.skuBaseList=(null==e?void 0:e.skuBaseList)||(null==e?void 0:e.skuV2List),e.skuBaseList.length>3&&(e.skuBaseList=e.skuBaseList.slice(0,3));for(var r=0;r<e.skuBaseList.length;r++){var s,l,u,p,c=e.skuBaseList[r];!c.skuPic&&(null!=c&&c.gifPicUrl||null!=c&&c.picUrl)&&(c.skuPic={gifPicUrl:null==c?void 0:c.gifPicUrl,picUrl:null==c?void 0:c.picUrl}),c.skuPrice||(c.skuPrice={dashPrice:null==c||null==(s=c.originPrice)||null==(l=s.newDashPrice)?void 0:l.text,sellPrice:null==c||null==(u=c.newSellPrice)?void 0:u.text}),c.skuName||(c.skuName=null==c||null==(p=c.skuTitle)?void 0:p.text)}this.setData({popData:e,rewardBg:n[(null==e||null==(o=e.skuBaseList)?void 0:o.length)||0].url,rewardBgHeight:n[(null==e||null==(a=e.skuBaseList)?void 0:a.length)||0].height},(function(){i.startRewardCountTime()}))}catch(i){t.log.info("[centbuy]弹窗报错",e),this.closePop()}},startRewardCountTime:function(){var e=this,t=(new Date).getTime(),n=this.data.popData.endTime;n&&(this.rewardCountTimeInterval||(this.rewardCountTimeInterval=setInterval((function(){n>=(t=1e3*(t/1e3+1))?e.setData({rewardNowTime:t}):(clearInterval(e.rewardCountTimeInterval),e.rewardCountTimeInterval=null,(0,i.toast)(i.TOAST_RESULT_TIMEOUT[2]),e.closePop())}),1e3)))},toUseReward:function(){var e=this;if("subPackages/centBuy/pages/index"===(null==o?void 0:o.page(-1).route))return!1;this.rewardCountTimeInterval=null,this.setData({showRewardPop:!1,rewardNowTime:null},(function(){e.goCentLanding()}))},activeClick:function(){var e=this,t="subPackages/centBuy/pages/index"===(null==o?void 0:o.page(-1).route);this.rewardCountTimeInterval=null,this.setData({showRewardPop:!1,rewardNowTime:null},(function(){e.data.isPopupFlow?e.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){if(t){var n=e.data.popData;e.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:n.jumpUrl||"igrocery://www.grocery.com/centBuy"}})}else e.goCentLanding()}}}):t?e.triggerEvent("activeClick"):e.goCentLanding()}))},goCentLanding:function(){var e;this.data.isPopupFlow?this.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:"igrocery://www.grocery.com/centBuy"}}):(this.triggerEvent("willGoLandPage"),null==o||null==(e=o.$router)||e.goto("igrocery://www.grocery.com/centBuy"),this.closePop())},closePop:function(){var e=this;this.setData({show:!1},(function(){e.popFinish()}))},popFinish:function(){this.data.isPopupFlow?this.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish}):this.triggerEvent("popFinish")}},this.data={},this.properties={show:{type:Boolean},popData:{type:Object,observer:function(e){this.showOnePercentPop(e)}},titleTheme:{type:String,value:""},isPopupFlow:{type:Boolean,value:!1}}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/88c9.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/8aff.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("./_api.js").qw.getApp)().yx_req("./1838.js");exports.__esModule=!0;var r=e(require("./f905.js")),t=require("./97cf.js"),s=e(require("./8844.js")),u=e(require("./5bac.js")),f=e(require("./634b.js")),i=e(require("./7069.js")),a=e(require("./5f57.js")),c=e(require("./07b9.js")),o=e(require("./2725.js")),q=e(require("./fedd.js")),p=e(require("./5b6e.js")),d=e(require("./93e1.js"));exports.oftenBuyPrefetcher=i.default,exports.centBuyPrefetcher=r.default,exports.normalSkuListPrefetcher=s.default,exports.speciaListPrefetcher=u.default,exports.rankListPrefetcher=f.default,exports.seasonPrefetcher=a.default,exports.centBuyAgainPrefetcher=t.centBuyAgainPrefetch,exports.newSeckillPrefetcher=d.default,exports.questionListPrefetcher=c.default,exports.questionDetailPrefetcher=o.default,exports.answerEditPrefetcher=q.default,exports.questionEditPrefetcher=p.default;
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/8aff.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/93bc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp;exports.__esModule=!0;var p=require("./1a16.js");o(),exports.monthCard=new p.PopLogic({popupType:15,name:"月卡弹窗",atcionList:[{name:"月卡弹窗-单张大图弹窗",showPop:function(o){o.jumpUrl&&o.bgPic&&this.popupController.OnePicPop(o)},activeClick:function(o,p){this.popupController.goLandingPage(p.jumpUrl)}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/93bc.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/93e1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.getNewSeckill=d,exports.getRequestWithReport=s,exports.isFpDataEmpty=function(e){return!e||(0,o.isEmptyObject)(null==e?void 0:e[0])&&(0,o.isEmptyObject)(null==e?void 0:e[1])};var t=r(e().yx_req("./8e21.js")),l=e().yx_req("./009f.js"),a=require("./cb0e.js"),i=e().yx_req("./3a6d.js"),o=e().yx_req("./0865.js"),n=require("./2dd0.js"),u=r(e().yx_req("./8fba.js"));function s(e,r,t){void 0===r&&(r={}),void 0===t&&(t={});var a=Date.now();return(0,l.get)({url:e,params:r}).then((function(e){var r,l;return(0,n.reportFpData)(e,"_interface"),null==(r=t)||null==(l=r.reportMetrics)||l.call(r,a),e})).catch((function(e){var r,l;return(0,n.reportFpData)(void 0,"_interface"),null==(r=t)||null==(l=r.errReporter)||l.call(r,e),{}}))}function d(e,r,l,o,n){void 0===l&&(l={}),void 0===o&&(o={}),void 0===n&&(n=!1);var d=(0,t.default)({},(0,a.parseQuery)(e,r),i.isRoutePrefetch,l),p=(0,t.default)({offset:1},d,{villagerVersionMode:null==u.default?void 0:u.default.getVillagerVersionMode(n),seckillLandingModule:5}),c=o,f=c.seckill;return c.group,s("/theme/seckill/landingpage",p,f)}exports.default={pagePath:"/pages/newSeckill/index",callback:d};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/93e1.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/9761.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,s=e().yx_req("./1838.js");exports.__esModule=!0;var r=s(e().yx_req("./8e21.js")),i=require("./1a16.js"),t=e().yx_req("./ec3a.js"),n=require("./d61a.js");exports.vMarketSku=new i.PopLogic({popupType:13,name:"菜场弹窗",atcionList:[{name:"菜场sku列表弹窗",showPop:function(e){var s="立即抢购",i=!1;(0,t.getSceneId)()===n.SCENEID.grouperLanding&&(s="立即分享，快速赚钱",i=!0),this.popupController.openPop("showVMarketSku",(0,r.default)({backgroundImage:"https://p0.meituan.net/groceryimages/3440f9e9d0842749d23b6e6651a63f50105415.png"},e,{btnText:s,isShare:i}))},activeClick:function(e,s){if((0,t.getSceneId)()!==n.SCENEID.grouperLanding&&s.jumpUrl){var r,i=s.jumpUrl,a=[];if(null!=s&&null!=(r=s.skuBaseList)&&r.length)for(var o=0;o<(null==s?void 0:s.skuBaseList.length);o++){var p=null==s?void 0:s.skuBaseList[o];a.push(p.skuId)}i.indexOf("?")>=0?i+="&skuList="+JSON.stringify(a)+"&page_from=cctc":i+="?skuList="+JSON.stringify(a)+"&page_from=cctc",this.popupController.goLandingPage(i)}else this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/9761.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/97cf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),r=e().yx_req("./1838.js");exports.__esModule=!0;var n,u,a,s,i,c=r(e().yx_req("./8e21.js")),o=r(e().yx_req("./9af8.js")),p=e().yx_req("./009f.js"),d=e().yx_req("./c16e.js"),l=e().yx_req("./913d.js"),f=(null==(n=e())?void 0:n.openSourceType)===l.OpenSourceType.MMP_TAB,h=exports.getHighLight=function(e){var t={};return t.shareSkuIds=e.jumpWithSkuIds||e.jumpWithSkuId||(e.searchSkuIds||"").split(",").slice(0,1).join(",")||"",t.shareSkuIdStrs=e.jumpWithSkuIdStrs||e.jumpWithSkuIdStr||(e.searchSkuIdStrs||"").split(",").slice(0,1).join(",")||"",t.shareSource={grouphead:"group",1:"helper",2:"user"}[e.sfrom]||"other",t.shareUserId=e.shareUserId||e.suid,e.hightLighted=!0,t},k=exports.getPageData=(u=(0,o.default)(t.mark((function e(r){var n,u;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,p.get)({url:"/activity/interact/newCustomer/back/landingPage/main",params:(0,c.default)({sceneFrom:f?1:0},r)});case 2:return u=e.sent,null==(n=u.skuList)||n.forEach((function(e){e.requestid=(null==u?void 0:u.M_TraceId)||""})),e.abrupt("return",u);case 5:case"end":return e.stop()}}),e)}))),function(e){return u.apply(this,arguments)});exports.getRecommendData=(a=(0,o.default)(t.mark((function e(r){var n,u;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,p.get)({url:"/activity/interact/newCustomer/back/landingPage/recommend",params:r});case 2:return u=e.sent,null==(n=u.skuList)||n.forEach((function(e){e.requestid=(null==u?void 0:u.M_TraceId)||""})),e.abrupt("return",u);case 5:case"end":return e.stop()}}),e)}))),function(e){return a.apply(this,arguments)}),exports.centBuyAgainPrefetch={pagePath:"/subPackages/centBuy/again/index",options:{type:d.PreFetchingType.NAVIGATE},callback:function(e,t){var r;return k((0,c.default)({pageReqToken:"",usePageReqToken:!0,offset:0,limit:6,topSkuIds:t.topSkuIds||"",topSkuScene:t.topSkuScene||"",clickSkuId:t.skuId||"",subscribeSceneCode:"ABCDXY"},t.isDirect?h(null==e||null==(r=e.$appShowOptions)?void 0:r.shareOptions):{}))}},exports.getSupernatantData=(s=(0,o.default)(t.mark((function e(r){var n;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,p.post)({url:"/activity/interact/delivery/resources/query",body:[(0,c.default)({},r)]});case 2:return n=e.sent,e.abrupt("return",n);case 4:case"end":return e.stop()}}),e)}))),function(e){return s.apply(this,arguments)}),exports.getFrequency=(i=(0,o.default)(t.mark((function e(r){var n;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,p.post)({url:"/activity/interact/delivery/report",body:r});case 2:return n=e.sent,e.abrupt("return",n);case 4:case"end":return e.stop()}}),e)}))),function(e){return i.apply(this,arguments)});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/97cf.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/9bb2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var t=require("./1a16.js"),r=require("./35aa.js"),o=e();exports.cashBack=new t.PopLogic({popupType:23,name:"下单返现",atcionList:[{name:"下单返现-九宫格抽奖弹窗",showPop:function(e){var r,o;e.awards=(r=e.awards,o={isface:!0,valid:!1,value:{text:"谢谢参与"}},new Array(8).fill(1).map((function(e,t){var n=o;if(t%2){var i=null==r?void 0:r[(t-t%2)/2];i&&(i.isface=!1),n=i||o}return n})));var n=function(e){var r=e.awards.map((function(e,r){var o,n;return{prize:(null==e?void 0:e.valid)||!1,content:[t.PopCreater.createImg({url:"http://p1.meituan.net/scarlett/782c1214f9e08cab986ec3642c569ac03643.png",size:{width:164,height:164},position:{x:0,y:0}}),t.PopCreater.createImg({url:(n=e.isface,"https://p1.meituan.net/mallimgs/"+(n?"0a49c04c7d036eeb887e6f4c48fbd04813299":"525d38a3cd443c7e06d772c73e05f09213149")+".png"),size:{width:70,height:70},position:{x:0,y:-23}}),t.PopCreater.createText({content:(null==e||null==(o=e.value)?void 0:o.text)||"谢谢惠顾",color:e.isface?"#8B0D00":"red",fontsize:28,position:{x:0,y:38}})]}}));return t.PopCreater.createRender(t.PopCreater.createView({size:{width:624,height:718},position:{x:0,y:60}}),t.PopCreater.createSudoku({background:t.PopCreater.createImg({url:e.bgPic||"https://p0.meituan.net/scarlett/b0e3a7a9d035486f66b97a008c44a41f302576.png",size:{width:624,height:922},position:{x:0,y:60}}),btn:t.PopCreater.createImg({url:"https://p0.meituan.net/mallimgs/7843b91660590658b439364857c7cfc377147.png",size:{width:164,height:164},position:{x:0,y:0},tapEvent:"activeClick"}),prize:{position:{x:0,y:210},size:{width:164,height:164},spacing:12},prizeItems:r}))}(e);this.popupController.showPopByRender(n)},activeClick:function(e,t){var o=this,n=t.awards.findIndex((function(e){return!e.valid}));n=n>=0?n:0,(0,r.getCashBack)({}).then((function(e){e.wined&&(n=t.awards.findIndex((function(e){return e.valid}))),o.useRenderFunc("startSudokuTo",n).then((function(){e.wined?o.nextPop(e):(o.popupController.toast("很遗憾没有中奖，下次加油哦"),o.popupController.refresh(),o.popFinish())}))})).catch((function(){o.useRenderFunc("startSudokuTo",n).then((function(){o.popupController.toast("很遗憾没有中奖，下次加油哦"),o.popupController.refresh(),o.popFinish()}))}))}},{name:"下单返现-券礼包弹窗",showPop:function(e){var r=function(e){var r=(new Date).getTime(),o=e.expireTime,n=Math.floor((o-r)/864e5);return t.PopCreater.createRender(t.PopCreater.createImg({url:"https://p0.meituan.net/scarlett/70897257d8f0556cb22c0b3743aed2a3305529.png",size:{width:640,height:680}}),t.PopCreater.createImg({url:"https://p0.meituan.net/scarlett/475e3a703e8a61291d371b8e7f30bb0841809.png",size:{width:560,height:110},position:{x:0,y:230},tapEvent:"activeClick"}),t.PopCreater.createText({content:"去下单",color:"#DB1716",fontsize:36,fontWeight:"bold",position:{x:0,y:225}}),t.PopCreater.createText({content:"返"+e.returnMoney/100+"元现金",color:"#FF1929",fontsize:66,fontWeight:"bold",position:{x:0,y:-10}}),t.PopCreater.createText({content:(e.taskPeriodDay||1)+"天下"+(e.totalOrderNum||1)+"笔"+(e.thresholdPayAmount/100||.01)+"元订单",color:"#FF1929",fontsize:36,fontWeight:"bold",position:{x:0,y:-90}}),t.PopCreater.createCountDown({position:{x:0,y:140},endTime:o,textColor:"#ffffff",backGroudColor:"transparent",front:n&&n>0?n+"天":"",behind:"后\b失效"}))}(e);this.popupController.showPopByRender(r)},activeClick:function(e,t){t.jumpUrl?this.popupController.goLandingPage(t.jumpUrl):(o.$cart.refreshCart(),this.popupController.refresh(),this.popFinish())}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/9bb2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/_api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={qw:getApp().yx_req("./7ef8.js")};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/_api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/a48f.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.__esModule=!0;var e=require("./0a89.js");exports.OnePicPop=function(r){return e.PopCreater.createRender(e.PopCreater.createImg({size:{width:640,height:790},url:r.bgPic,tapEvent:"activeClick"}))};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/a48f.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/a637.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,t=o().yx_req("./1838.js");exports.__esModule=!0;var e=t(o().yx_req("./8e21.js")),i=t(o().yx_req("./741a.js")),a=o().yx_req("./15e3.js"),n=o().yx_req("./0865.js"),s=o().yx_req("./2ed2.js"),p="SKY_LAND_COUPON",u=function(o){return o.abTestInfo,{displayMode:"popup",layerType:"",sliceCount:-1}},r=function(o,t){var e=[],i=[],a=[],s=[],p=[],u=[],r=(o||{}).exposureCouponList;if(r)try{i=u=JSON.parse(r),t>0&&(i=u.slice(0,t)),e=(i=i.map((function(o){return 1===o.couponType?(o.cusSubTitle="全场商品可用",o.cusSubTitleType="all"):(o.cusSubTitle="部分商品可用",o.cusSubTitleType="part"),(0,n.formatTimeToDay)(new Date(o.expireTime))===(0,n.formatTimeToDay)(new Date)&&(o.cusTimeDesc="今日有效"),o}))).map((function(o){return o.activityId})),a=i.map((function(o){return o.couponId})),s=i.map((function(o){return o.couponCode})),p=i.map((function(o){return o.issueIdentification||2}))}catch(o){i=[]}return{couponList:i,activityIds:e,couponIds:a,couponCodes:s,issueIds:p,assignCount:u.length}};exports.SkyLandLottery=function(o){function t(t){var i;i=o.call(this,t)||this,s.log.info(p,"lottery-pop options: "+JSON.stringify(t));var a=u(t.popData).sliceCount,n=r(t.popData,a),c=n.activityIds,y=n.couponIds,d=n.couponCodes,m=n.issueIds,l=(null==t?void 0:t.popData)||{},_={booth_code:l.boothCode,part_id:l.compTemplateId||"-999",popup_id:4,item_id:d,item_type:"coupon",coupon_code:d,coupon_id:y,issue_id:m,coupon_activity_id:c,coupon_status:"成功"};return i.popList=[{name:"天降券-首页-抽奖弹窗",lxConfig:{mv:"b_youxuan_wmvhjnyg_mv",mc:"b_youxuan_wmvhjnyg_mc",mcParams:_,mvParams:_}},{name:"天降券-首页-抽奖结果",lxConfig:{mv:"b_youxuan_r1q8ym6e_mv",mvParams:(0,e.default)({},_,{activity_id:c}),mcParams:_}}],i}return(0,i.default)(t,o),t.prototype.newPopStart=function(){s.log.info(p,"newPopStart >>>");var o=u(this.popData),t=o.sliceCount,i=o.displayMode,a=o.layerType,n=r(this.popData,t),c=n.couponList,y=n.activityIds,d=n.assignCount;this.showPop("sky-land-lottery",(0,e.default)({},this.popData,{couponList:c,displayMode:i,layerType:a,activityIds:y,assignCount:d}),!0)},t}(a.PopManager);
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/a637.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/a8a4.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("./_api.js").qw.getApp;exports.__esModule=!0;var s=require("./1a16.js"),e=require("./0e73.js"),o=i();exports.newUserFreeGoods=new s.PopLogic({popupType:21,name:"新人免费赠品弹窗",notNeedLogin:!1,atcionList:[{name:"新人免费赠品弹窗",showPop:function(i){var s;if(i||this.popFinish(),i.jumpUrl&&i.bgPic&&i.skuBaseList){var e=i.skuBaseList.slice(0,4).map((function(i){return{skuId:(null==i?void 0:i.skuId)||0,skuTitle:{text:(null==i?void 0:i.skuName)||""},picUrl:null==i?void 0:i.skuPic.picUrl,gifPicUrl:null==i?void 0:i.skuPic.gifPicUrl,soldOut:!(null==i||!i.skuProfitTag.text)}}));i.skuBaseList=e,i.skuIds=e.map((function(i){return i.skuId})),null==o||null==(s=o.$lxLog)||s.mv("b_youxuan_5ik88nnt_mv",{sku_list:i.skuIds||[]}),this.popupController.openPop("showNewUserFreeGoods",i)}},activeClick:function(i,s){var u=this;(0,e.getUserRights)({poiId:o.$poi.getPoiId(),poiIdStr:o.$poi.getPoiIdStr()}).then((function(i){if(i.newUser)if(s.jumpUrl){var e,t=s.jumpUrl;null==o||null==(e=o.$lxLog)||e.mc("b_youxuan_0l714p84_mc",{sku_list:s.skuIds||[]}),u.popupController.goLandingPage(t)}else u.popFinish();else u.popupController.toast("免费领是新人活动，您已不是新用户，看看其他活动吧"),u.popFinish()}))}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/a8a4.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/b03e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),i=require("./_api.js").qw.getApp;exports.__esModule=!0;var r=require("./d61a.js");exports.default={gbc_grocery_exhibition_popup_newer_encore:[e({lxData:{toast_name:"新人返场活动弹窗",index_id:-999}},r.PopupFlowAction.ActiveClick,(function(e,p,o){if(void 0===o&&(o={}),"pages/grouperLanding/index"!==(null==(a=i())||null==(s=a.page())?void 0:s.route)&&p.jumpUrl){var t,u=o.index,n=o.sku,l=p.jumpUrl;n&&l.indexOf("?")>-1&&(l+="&skuId="+((null==p||null==(t=p.skuBaseList[u])?void 0:t.skuId)||"")),e.triggerEvent("popupAction",{type:r.PopupFlowAction.Jump,ext:{url:l}})}else e.triggerEvent("popupAction",{type:r.PopupFlowAction.Finish});var s,a}))]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/b03e.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/c10e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=e().yx_req("./7ad3.js"),t=e().yx_req("./1838.js");exports.__esModule=!0;var s,a=t(e().yx_req("./8e21.js")),c=t(e().yx_req("./9af8.js")),o=e().yx_req("./009f.js"),n=e().yx_req("./2ed2.js"),l=t(e().yx_req("./b232.js")),i=e().yx_req("./a47a.js");exports.closeCallback=(s=(0,c.default)(r.mark((function e(t){return r.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,o.post)({url:"/core/resource/close/callback",body:(0,a.default)({cityId:l.default.$poi.getCityId()||""},t),setting:{domain:i.getExhibitionDomain()}});case 3:e.next=8;break;case 5:e.prev=5,e.t0=e.catch(0),n.log.error("[close-btn]: closeCallback",e.t0);case 8:case"end":return e.stop()}}),e,null,[[0,5]])}))),function(e){return s.apply(this,arguments)});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/c10e.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/c3d0.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,n=e().yx_req("./1838.js");exports.__esModule=!0;var r=n(e().yx_req("./8e21.js")),i=require("./24f9.js"),a=e().yx_req("./7747.js");e().yx_req("./b8a1.js")(t),exports.newPopup=function(e){return(0,i.defineComponent)({properties:(0,r.default)({show:{type:Boolean,value:!1},popData:{type:Object,value:{}},popShowIndex:{type:Number,value:0}},e.properties||{}),behaviors:e.behaviors,data:(0,r.default)({},e.data||{}),methods:(0,r.default)({mc:function(e){this.triggerEvent("popEvent",{eventName:"mc",eventData:e||{}})},mv:function(e){this.triggerEvent("popEvent",{eventName:"mv",eventData:e||{}})},finish:function(){this.triggerEvent("popEvent",{eventName:"finish"})},goto:function(e,t){this.triggerEvent("popEvent",{eventName:"goto",eventData:{url:e,params:t}})},mounted:function(){this.triggerEvent("popEvent",{eventName:"mounted",eventData:{}})},next:function(){this.triggerEvent("popEvent",{eventName:"next",eventData:{}})},handler:function(){this.mc(),this.triggerEvent("handler")}},e.methods||{}),lifetimes:(0,r.default)({},e.lifetimes||{},{ready:function(){var t;(0,a.reportMetrics)(a.metricsTag.pop_mounted);var n=null==(t=e.lifetimes)?void 0:t.ready;n&&n.call(this),this.triggerEvent("popEvent",{eventName:"compMounted"})}})})};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/c3d0.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/c791.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var t=e().yx_req("./5c4b.js");exports.default={5:[void 0,void 0,{lxData:{toast_name:"新人专享品礼包-结果弹窗"},activeClick:function(e,r){e.triggerEvent("popupAction",{type:t.PopupFlowAction.Jump,ext:{url:r.jumpUrl||"igrocery://www.grocery.com/centBuy"}})}}]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/c791.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/cb0e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.parseQuery=function(r,t){var i,d,s,u;void 0===t&&(t=o());var n=r.skuListV1,p=void 0===n?"":n,S=r.skuList,c=void 0===S?"":S,I=r.skuIdStrList,l=void 0===I?"":I,a=r.skuId,k=void 0===a?"":a,v=r.skuIdStr,m=void 0===v?"":v,L=r.sfrom,f=void 0===L?"":L,C=r.btoc_from,_=[],g=[],h=k,q=m,w=2,y={};try{p?_=(_=JSON.parse(decodeURIComponent(p||"")||"[]")).map((function(o){return o.id})):(_=JSON.parse(decodeURIComponent(c||"")||"[]"),g=decodeURIComponent(l||"").split(",")||[],l&&e.log.info("[secKill] parseQuery: skuIdStrList = "+l+", entranceShowSkuIdStrList = "+g)),"1"===f&&(w=4),h||q||(h=_[0]||"",q=g[0]||""),C&&(y.btocFrom=C)}catch(o){_=[],g=[],h="",q=""}return{sfrom:f,poiId:null==(i=t)||null==(d=i.$poi)?void 0:d.getPoiId(),poiIdStr:null==(s=t)||null==(u=s.$poi)?void 0:u.getPoiIdStr(),entranceShowSkuIdList:_,entranceShowSkuIdStrList:g,userClickSkuId:h,userClickSkuIdStr:q,reqSource:w,jumpOptions:y}};var e=o().yx_req("./2ed2.js");
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/cb0e.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/d0dc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),r=e().yx_req("./1838.js");exports.__esModule=!0;var n=r(e().yx_req("./9af8.js")),a=0;exports.sudokuData={activeIndex:-1,sudokuRollEnd:!1},exports.sudoku={startSudokuTo:function(e){var r=this;return(0,n.default)(t.mark((function n(){return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!r.rolling){t.next=2;break}return t.abrupt("return",!1);case 2:return r.rolling=!0,r.speed=100,r.times=0,r.cycle=50,r.prizeId=e,r.time=0,t.next=10,r.safeSetData({activeIndex:0});case 10:return t.abrupt("return",r.roll());case 11:case"end":return t.stop()}}),n)})))()},roll:function(){var e=this;return(0,n.default)(t.mark((function r(){return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.time+=e.speed,e.times+=1,e.safeSetData({activeIndex:e.data.activeIndex>=7?0:e.data.activeIndex+1}),!(e.times>e.cycle+10&&e.data.activeIndex===e.prizeId)){t.next=9;break}return clearTimeout(e.timer),a=0,e.times=0,e.rolling=!1,t.abrupt("return",new Promise((function(t){setTimeout((function(){e.safeSetData({sudokuRollEnd:!0},(function(){t()}))}),500)})));case 9:return e.times<e.cycle?e.speed-=20:e.times===e.cycle?a=8*Math.random()|0:e.times>e.cycle+10&&(0===a&&7===e.data.activeIndex||a===e.data.activeIndex+1)?e.speed+=90:e.speed+=30,e.speed<30&&(e.speed=30),t.abrupt("return",new Promise((function(t){e.timer=setTimeout((function(){e.roll().then((function(){t()}))}),e.speed)})));case 12:case"end":return t.stop()}}),r)})))()}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/d0dc.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/d61a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,p=o().yx_req("./1838.js");exports.__esModule=!0,exports.autoPop=exports.allCloseObj=exports.YXReportTarget=exports.TOAST_RESULT_TIMEOUT=exports.TOAST_NOT_NEWSER_RADIO=exports.TOAST_NOT_NEWSER_4_FREE_ORDER=exports.TOAST_NOT_NEWSER=exports.SCENEID=exports.PopupFlowAction=exports.LX_BIDS_POPUPS=exports.LX_BIDS_NEWPOPUPS=exports.CouponRewardType=exports.BANNER_STATUS=void 0,exports.dispatchAction=function(o,p,e,t){var a;void 0===t&&(t={});var s=o.dyProps;if(s){var _=s.popupData,r=s.popData,i=s.popupIndex,n=s.popupType;if((_||r)&&void 0!==i&&void 0!==n){var P=(null==r?void 0:r.templateKey)||(null==_?void 0:_.templateKey),x=(null==(a=p[P])?void 0:a[i])||{},S=x.lxData,l=x[e],O={};O.popupKey=P+"-"+i,S&&(O.lxData=S),l&&(O.action=function(p){l&&l(o,_||r,(0,u.default)({isLoginPopupChanged:p},t))}),o.triggerEvent("popupAction",{type:e,ext:O})}}},exports.dispatchActiveClickActions=function(o,p){var e,t=o.data,s=t.popupData,_=t.popData,r=t.popupIndex,u=t.popupType;if(t.isPopupFlow&&(s||_)&&void 0!==r&&void 0!==u){var i=(null==(e=p[u])?void 0:e[r])||{},n=i.lxData,P=i.activeClick,x={action:function(p){P&&P(o,s,p)}};n&&(x.lxData=n),o.triggerEvent("popupAction",{type:a.ActiveClick,ext:x})}},exports.dispatchShowLxData=function(o,p){var e,t=o.data,s=t.popupIndex,_=t.popupType,r=t.isPopupFlow,u=t.popData,i=t.popupData;if(r&&void 0!==s&&void 0!==_){var n=((null==(e=p[_])?void 0:e[s])||{}).lxData,P={},x=(null==u?void 0:u.templateKey)||(null==i?void 0:i.templateKey);n&&(P.lxData=n,P.popupKey=x+"-"+s),o.triggerEvent("popupAction",{type:a.Show,ext:P})}},exports.toast=function(p){var e=o();e&&e.page()&&"function"==typeof e.page().toast&&p&&e.page().toast(p)};var e,t,a,s,_,r,u=p(o().yx_req("./8e21.js")),i=(exports.TOAST_NOT_NEWSER="抱歉，你不是新用户哦，不能参加新人礼包抽奖活动，看看其它秒杀商品吧",exports.TOAST_NOT_NEWSER_4_FREE_ORDER="手速太慢，活动领取失败，下次加油哦～",exports.TOAST_NOT_NEWSER_RADIO="抱歉，你不是新用户哦，不能参加新人全额返活动，看看其他秒杀商品吧",exports.TOAST_RESULT_TIMEOUT={0:"今日活动已结束，明天再来看看吧～",1:"今日新人红包活动已结束，明天再来看看吧～",2:"今日新人礼包活动已结束，明天再来看看吧～",3:"今日新人精选品活动已结束，明天再来看看吧～",9:"今日免单已结束，明天再来看看吧～",10:"今日新人精选品活动已结束，明天再来看看吧～"},exports.SCENEID={none:0,index:1,fastCategoryList:2,newUser:5,grouperLanding:6,maicaiqianMiddleware:7});exports.autoPop=[i.fastCategoryList],(t=e||(exports.CouponRewardType=e={}))[t.DISCOUNT=1]="DISCOUNT",t[t.REDPACKET=2]="REDPACKET",exports.LX_BIDS_POPUPS={POP_START:"b_youxuan_sehov74c_mv",POP_FINISH:"b_youxuan_fp0478rl_mc",POP_NEXT:"b_youxuan_7cticdlp_mc",POP_JUMP:"b_youxuan_xz83scjf_mc",POP_SHOW:"b_youxuan_oc8e4pf6_mv",POP_CLICK:"b_youxuan_oc8e4pf6_mc",NO_POP:"b_youxuan_oov5ret6_mv",POP_CLOSE:"b_youxuan_y6n4n9he_mc"},exports.LX_BIDS_NEWPOPUPS={POP_SHOW:"b_youxuan_m5hlayyf_mv",POP_CLICK:"b_youxuan_m5hlayyf_mc",POP_CLICK_CLOSE:"b_youxuan_4idxytn9_mc"},exports.allCloseObj={showRender:!1,showShareSkuPop:!1,showDrawPop:!1,showDrawResultPop:!1,showFreeResultPop:!1,showLotteryWheel:!1,showRedPacketPopup:!1,showCouponPopup:!1,showCentBuyList:!1,showRatioRefund:!1,showDropCoupon:!1,showVMarketSku:!1,showNewUserFreeGoods:!1,showPrePayment:!1,showNewUserCoupon:!1,showNewUserPackage:!1,showNewUserSkus:!1,showMultiSkuPopup:!1,showDynamicPopup:!1,showMtBanner:!1,showCutOffOrderPop:!1},exports.YXReportTarget={CLOSEPOP:"close_pop",REQ_START_TIME:"popup_req_start_time",REQ_SUCCESS_TIME:"popup_req_success_time",SHOWN_TIME:"popup_shown_time",POPUP_SHOWN:"popup_shown"},(s=a||(exports.PopupFlowAction=a={})).Finish="popFinish",s.Close="closePop",s.Show="showPop",s.Start="startPop",s.No="noPop",s.Jump="willGoLandPage",s.Next="nextPop",s.Timeout="timeout",s.ActiveClick="activeClick",(r=_||(exports.BANNER_STATUS=_={}))[r.SHOW=0]="SHOW",r[r.CLICK=1]="CLICK",r[r.CLOSE=2]="CLOSE";
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/d61a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/dd4b.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./1838.js");exports.__esModule=!0;var i=e(t().yx_req("./8e21.js")),n=t().yx_req("./2ed2.js"),o=t().yx_req("./5c4b.js"),a=require("./3aaa.js"),u=require("./d0dc.js"),r=require("./7192.js"),p=e(require("./f19a.js")),s=t().yx_req("./76a9.js"),l="[popup][render]",h=t().yx_req("./b1d6.js").rpx2px;exports.default=new function(){var t,e,d,g,c,f,v,w,y,S;this.attached=function(){n.log.info(l+"attached")},this.methods=(0,i.default)({},r.image,a.turnTable,u.sudoku,{onRenderDataChange:function(t){(0,o.dispatchShowLxData)(this,p.default),n.log.info(l+"renderData",t);for(var e=0;e<t.itemList.length;e++){var i=t.itemList[e];if(n.log.info(l+"renderData",i),"view"===i.type||"img"===i.type||"sudoku"===i.type||"turnTable"===i.type){this.safeSetData({popupHeight:h(i.size.height),popupWidth:h(i.size.width)});break}}},onShowChange:function(t){t&&(n.log.info(l+"showPop",t),this.data.renderData.imageNub||this.popShown())},popFinish:function(t){this.data.isPopupFlow?this.triggerEvent("popupAction",{type:o.PopupFlowAction.Finish}):this.triggerEvent("popFinish"),this.safeSetData({show:!1,popShown:!1},(function(){n.log.info(l+"innerClose")}))},activeClick:function(t){var e,i,n;this.data.isPopupFlow?(0,o.dispatchActiveClickActions)(this,p.default):this.triggerEvent("activeClick",{id:null==t||null==(e=t.currentTarget)||null==(i=e.dataset)||null==(n=i.opt)?void 0:n.id})},popShown:function(t){var e=this;this.safeSetData({popShown:!0},(function(){n.log.info(l+"popShown"),!e.data.isPopupFlow&&e.triggerEvent("popShown")}))},timeout:function(t){this.triggerEvent("timeout")},willGoLandPage:function(t){this.triggerEvent("willGoLandPage")},startTurnTable:function(t){var e,i,n;this.triggerEvent("startTurnTable"),this.startTurnTableAnimation(null==t||null==(e=t.currentTarget)||null==(i=e.dataset)||null==(n=i.opt)?void 0:n.id)},safeSetData:function(t,e){var i=this;for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&void 0===t[o]&&(delete t.key,n.log.error("[safeSetData]:keyValue undefined",o));return new Promise((function(n,o){try{i.setData(t,(function(){e&&e(),n()}))}catch(t){o(t)}}))}}),this.data=(0,i.default)({},u.sudokuData,a.turnTableData,{popShown:!1,popupHeight:this.popupHeight,popupWidth:this.popupWidth,windowWidth:(null==(t=s)||null==(e=t.getSystemInfoSync())?void 0:e.windowWidth)||800,windowHeight:(null==(d=s)||null==(g=d.getSystemInfoSync())?void 0:g.windowHeight)||1e3,statusBarHeight:(null==(c=s)||null==(f=c.getSystemInfoSync())?void 0:f.statusBarHeight)||48,menuButtonSafeHeight:(null==(v=s)||null==(w=v.getMenuButtonBoundingClientRect())?void 0:w.height)||40+(null==(y=s)||null==(S=y.getMenuButtonBoundingClientRect())?void 0:S.top)||40}),this.properties={show:{type:Boolean,value:!1,observer:function(t){this.onShowChange(t)}},renderData:{type:Object,value:{},observer:function(t){this.onRenderDataChange(t)}},isPopupFlow:{type:Boolean,value:!1},popupType:Number,popupData:Object,popupIndex:Number}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/dd4b.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/de26.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p,e;exports.__esModule=!0,exports.popType=void 0,(e=p||(exports.popType=p={}))[e.TWO=1]="TWO",e[e.THREE=2]="THREE",e[e.FOUR=3]="FOUR",e[e.ANIMATION=4]="ANIMATION",e[e.SIX=5]="SIX";
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/de26.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/de41.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var p=require("./1a16.js"),o=e().yx_req("./ec3a.js"),r=require("./d61a.js");exports.prePayment=new p.PopLogic({popupType:18,name:"待支付弹窗",atcionList:[{name:"待支付弹窗",showPop:function(e){this.popupController.openPop("showPrePayment",e)},activeClick:function(e,p){if((0,o.getSceneId)()!==r.SCENEID.grouperLanding&&p.jumpUrl){var i=p.jumpUrl;this.popupController.goLandingPage(i)}else this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/de41.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/de9a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/defineProperty"),e=require("./_api.js").qw.getApp,p=e().yx_req("./7ad3.js"),o=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.genNewPopupLxParams=x,exports.popupShowKeyInfoMap=exports.popupFlowWhiteList=exports.popupFlowActionMap=void 0;var i=o(e().yx_req("./9af8.js")),r=o(e().yx_req("./f50a.js")),n=o(e().yx_req("./8e21.js")),u=e().yx_req("./2ed2.js"),a=require("./d61a.js"),s=require("./a48f.js"),c=e().yx_req("./6130.js"),l=e().yx_req("./ec3a.js"),h=require("./35aa.js"),d=e().yx_req("./08cb.js"),_=require("./c10e.js"),P={toast_type:-999,tactic_code:-999,popup_id:-999,popup_status:-999,part_id:-999,booth_code:-999,activity_id:-999,activity_name:"-999",activity_status:-999,activity_type:-999,strategy_name:"-999"},g=e(),f=(exports.popupFlowWhiteList=[1,2,5,28],exports.popupFlowActionMap={1:["gbc_grocery_exhibition_popup_lottery_wheel",t(t({},a.CouponRewardType.DISCOUNT,"gbc_grocery_exhibition_popup_coupon"),a.CouponRewardType.REDPACKET,"gbc_grocery_exhibition_popup_red_packet")],2:["gbc_grocery_exhibition_popup_cent_buy_list"],5:["gbc_grocery_exhibition_popup_render_one_pic","gbc_grocery_exhibition_popup_draw","gbc_grocery_exhibition_popup_draw_result"],28:["gbc_grocery_exhibition_popup_toupin"]}),y=exports.popupShowKeyInfoMap={gbc_grocery_exhibition_popup_render_one_pic:function(t){return{renderData:(0,s.OnePicPop)(t),showRender:!0}},gbc_grocery_exhibition_popup_draw:function(){return{showDrawPop:!0}},gbc_grocery_exhibition_popup_draw_result:function(){return{showDrawResultPop:!0}},gbc_grocery_exhibition_popup_cent_buy_list:function(){return{showCentBuyList:!0}},gbc_grocery_exhibition_popup_lottery_wheel:function(){return{showLotteryWheel:!0}},gbc_grocery_exhibition_popup_coupon:function(){return{showCouponPopup:!0}},gbc_grocery_exhibition_popup_red_packet:function(){return{showRedPacketPopup:!0}},gbc_grocery_exhibition_popup_streamer_common:function(){return{showMtBanner:!0}},new_gbc_grocery_exhibition_popup_sell_out:function(){return{showCutOffOrderPop:!0}}};function x(t){var e=t.popupData,p=t.ext,o=t.templateKey,i=t.sceneId,r=t.currentIndex,u=e||{},a=u.trafficTrackInfo,s=void 0===a?{}:a,c=u.materialId,l=u.materialName,h=u.materialTrackInfo,d=u.trackInfo,_=void 0===d?{}:d,g=s.trafficType,f=s.trafficStrategy;return(0,n.default)({},P,{toast_name:(null==e?void 0:e.resourceName)||"-999",scene_id:i||-999,button_name:(null==e?void 0:e.confirmText)||"-999",sub_title:(null==e?void 0:e.subTitle)||"-999",module_title:(null==e?void 0:e.title)||"-999",resource_id:(null==e?void 0:e.resourceId)||-999,resource_name:(null==e?void 0:e.resourceName)||"-999",popup_class:(null==e?void 0:e.popupClass)||-999,traffic_strategy_name:f||"",moudle_trace_type:g||-999,module_index_id:r||0,sub_traffic_strategy_name:(null==h?void 0:h.trafficStrategy)||"-999",sub_module_trace_type:(null==h?void 0:h.trafficType)||-999,sub_resource_name:l||"-999",sub_resource_id:c||-999,jump_page_name:_.arkId||"-999",target_text:_.targetText||"-999",long_activity_type:(null==_?void 0:_.longTermActivityType)||"-999",index_id:-999},p,{popup_type:o||-999})}var v=function(){function t(){this.currentIndex=0,this.showedPopups=new Set,this.isAfterLoginPopupDataChanged=!1,this.isBlockNextPopup=!1,this.showLxDataMap={},this.isSettingData=!1}var e,o,s,P=t.prototype;return P.reset=function(){this.showLxDataMap={},this.isBlockNextPopup=!1,this.isAfterLoginPopupDataChanged=!1,this.currentIndex=0},P.triggerEventProxy=function(t,e){void 0===e&&(e={});var p=(this.popupData||{}).popupType,o=(0,n.default)({popupType:p,popupData:this.popupData},e);this.compIns.triggerEvent(t,o),null==g||g.$event.emit("popupSender_"+t,o)},P.init=function(t){this.compIns=t},P.startPopupFlow=function(t,e){this.reset(),function(t){var e=t.styleType,p=t.popupType,o=t.popups;1===p&&"single"!==e&&o.forEach((function(t,e){if(0===e)t.templateKey=f[p][e];else{var o=t.coupon;t.templateKey=f[p][e][+o.rewardType]}})),2===p&&"dynamic"!==e&&o.forEach((function(t,e){t.templateKey=f[p][e]})),5===p&&"single"!==e&&o.forEach((function(t,e){t.templateKey=f[p][e]})),28===p&&o.forEach((function(t,e){t.templateKey=f[p][e]}))}(t),this.popupData=t,this.sceneId=e,this.templateConfig=t.templateConfig||{};var p=t.popups;p&&p.length?(this.startPopup(),this.showPopup()):this.noPop()},P.getCurrentCid=function(){try{var t,e=((null==(t=this.compIns)?void 0:t.data)||{}).route,p=d.LX_CONFIG[e]&&d.LX_CONFIG[e].cid||"";return u.log.info("[popupSender] getCurentCid===> "+p),p?{cid:p}:{}}catch(t){return u.log.error("[popupSender] getCurentCid===> "+t),{}}},P.reportLx=function(t,e,p){var o,i,r;void 0===e&&(e=!1),void 0===p&&(p={});var n,u=this.getCurrentCid(),a=((null==(o=this.popupData)?void 0:o.popups[this.currentIndex])||{}).templateKey,s=this.showLxDataMap[a+"-"+this.currentIndex];Object.assign(p,s||{},{traceid:null==(i=this.popupData)?void 0:i.traceid}),e?null==g||null==(r=g.$lxLog)||r.mc(t,this.getPopupLxParams(p),u):null==g||null==(n=g.$lxLog)||n.mv(t,this.getPopupLxParams(p),u)},P.getPopupLxParams=function(t){void 0===t&&(t={});var e=this.popupData||{},p=e.trafficTrackInfo,o=void 0===p?{}:p,i=e.popupType,r=e.popupId,u=e.popupName,a=void 0===u?"":u,s=e.newPopup,c=o.trafficType,l=o.trafficStrategy;return s?x({popupData:this.popupData,templateKey:this.currentSubPopup.templateKey,ext:t,currentIndex:this.currentIndex,sceneId:this.sceneId}):(0,n.default)({toast_name:a||"-999",popup_type:i||-999,scene_id:this.sceneId||-999,resource_id:r||-999,resource_name:a||"-999",traffic_strategy_name:l||"-999",moudle_trace_type:c||-999},t)},P.popupLog=function(t,e){void 0===e&&(e={});var p=this.popupData||{},o=p.popupType,i=p.popupName;u.log.info("[popup-sender]: "+t,(0,n.default)({popupName:i,popupType:o,currentIndex:this.currentIndex},e))},P.noPop=function(){this.triggerEventProxy(a.PopupFlowAction.No),this.popupLog(a.PopupFlowAction.No),this.reportLx(a.LX_BIDS_POPUPS.NO_POP),this.finishPopup()},P.startPopup=function(){this.popupLog(a.PopupFlowAction.Start),this.triggerEventProxy(a.PopupFlowAction.Start),this.reportLx(a.LX_BIDS_POPUPS.POP_START)},P.showPopup=function(){var t=(this.popupData||{}).popupType;this.showedPopups.add(t),this.isBlockNextPopup?(this.isBlockNextPopup=!1,(0,a.toast)("抱歉，活动太火爆，领取失败"),this.finishPopup({isBlockNextPopup:!0})):(this.triggerEventProxy(a.PopupFlowAction.Show),this.popupLog(a.PopupFlowAction.Show),this.sendDataToView())},P.JumpLanding=function(t){void 0===t&&(t={});var e=t,p=e.url,o=void 0===p?"igrocery://www.grocery.com/centBuy":p,i=e.lxData,r=void 0===i?{}:i;this.reportLx(a.LX_BIDS_POPUPS.POP_JUMP,!0,(0,n.default)({url:o},r)),this.popupLog(a.PopupFlowAction.Jump,t),this.triggerEventProxy(a.PopupFlowAction.Jump,t),this.nextPop({isOnlyReport:!0,goLandingPage:!0}),o&&(null==g||g.$router.goto(o))},P.nextPop=function(t){if(void 0===t&&(t={}),!this.isSettingData){var e=t,p=e.lxData,o=void 0===p?{}:p,i=e.goLandingPage;this.reportLx(a.LX_BIDS_POPUPS.POP_NEXT,!0,(0,n.default)({goLandingPage:i},o)),this.popupLog(a.PopupFlowAction.Next,t);var r=t.isOnlyReport;void 0!==r&&r?this.finishPopup(t):(this.plusCurrentIndex(),this.showPopup())}},P.plusCurrentIndex=function(){var t=(this.popupData||{}).popups,e=(void 0===t?[]:t).length-1;this.currentIndex=this.currentIndex===e?e:this.currentIndex+1},P.sendDataToView=function(){var t,e,p,o=this;this.isSettingData=!0;var i=(this.currentSubPopup||{}).templateKey,r=(null==(t=this.popupData)||null==(e=t.trackInfo)?void 0:e.longTermActivityType)||"";if(!i)return this.isSettingData=!1,void this.finishPopup({noTemplateKey:!0});var u=y[i],s={longTermActivityType:r,isPopupFlow:!0,popData:this.currentSubPopup,popupType:null==(p=this.popupData)?void 0:p.popupType,currentIndex:this.currentIndex};this.currentIndex&&(s=(0,n.default)({},s,a.allCloseObj)),u?Object.assign(s,u(this.currentSubPopup)):Object.assign(s,{templateKey:i,showDynamicPopup:!0}),this.compIns.setData(s,(function(){o.isSettingData=!1}))},P.clickPopup=(e=(0,i.default)(p.mark((function t(e){var o,i,r,u,s,c,l,d,_,P,f=this;return p.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(void 0===e&&(e={}),r=(i=e).action,u=i.lxData,s=void 0===u?{}:u,this.popupLog(a.PopupFlowAction.ActiveClick,(0,n.default)({},e,{isAfterLoginPopupDataChanged:this.isAfterLoginPopupDataChanged})),c=null!=(o=this.popupData)&&o.newPopup?a.LX_BIDS_NEWPOPUPS.POP_CLICK:a.LX_BIDS_POPUPS.POP_CLICK,this.reportLx(c,!0,s),l=this.currentSubPopup||{},d=l.needLogin,_=l.notNeedLogin,P=this.isAfterLoginPopupDataChanged,this.isAfterLoginPopupDataChanged=!1,null!=g&&g.isLogin()||_&&!d){t.next=13;break}return t.next=11,null==g?void 0:g.$login.login().then((function(){f.refreshPopupByLogin()}));case 11:t.next=14;break;case 13:r&&r(P);case 14:(0,h.reportBannerData)({taskId:this.compIns.mtTaskId,dataType:a.BANNER_STATUS.CLICK});case 15:case"end":return t.stop()}}),t,this)}))),function(t){return e.apply(this,arguments)}),P.refreshPopupByLogin=(o=(0,i.default)(p.mark((function t(){var e,o,i,r,n,u,a,s,d,_,P,f;return p.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,c.getRiskParams)();case 2:return a=t.sent,s={sceneId:this.sceneId||(0,l.getSceneId)(),poiId:g.$poi.getPoiId(),poiIdStr:g.$poi.getPoiIdStr(),filterType:Array.from(this.showedPopups.values()),popupTypes:[null==(e=this.popupData)?void 0:e.popupType],riskParams:JSON.stringify(a),pageAccessId:(0,l.getPageAccessId)()},null!=(o=this.popupData)&&o.newPopup&&(s.resourceIds=this.popupData.resourceId),t.next=7,(0,h.getPopupByScene)(s);case 7:d=t.sent,_=(null==d||null==(i=d.popups)?void 0:i[0])||{},P=null==_?void 0:_.popups,f=null==_?void 0:_.popupType,((null==(r=this.popupData)?void 0:r.newPopup)!==_.newPopup||(null==P||!P.length)&&null!=(n=this.popupData)&&n.popups.length||f!==(null==(u=this.popupData)?void 0:u.popupType)||this.popupData.newPopup&&this.popupData.resourceId!==_.resourceId)&&(this.isBlockNextPopup=!0,this.isAfterLoginPopupDataChanged=!0);case 12:case"end":return t.stop()}}),t,this)}))),function(){return o.apply(this,arguments)}),P.clickCloseBtn=(s=(0,i.default)(p.mark((function t(e){var o,i,r,n,s;return p.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return void 0===e&&(e={}),t.prev=1,r=(i=e).lxData,n=void 0===r?{}:r,s=i.action,this.reportLx(a.LX_BIDS_NEWPOPUPS.POP_CLICK_CLOSE,!0,n),s&&s(),t.next=7,(0,_.closeCallback)({resourceType:"popup",resourceId:null==(o=this.popupData)?void 0:o.resourceId});case 7:t.next=12;break;case 9:t.prev=9,t.t0=t.catch(1),u.log.error("clickCloseBtn===>",e,t.t0);case 12:case"end":return t.stop()}}),t,this,[[1,9]])}))),function(t){return s.apply(this,arguments)}),P.finishPopup=function(t){var e,p;void 0===t&&(t={});var o=t,i=o.userClick,r=o.lxData,n=void 0===r?{}:r;this.popupLog(a.PopupFlowAction.Finish,t),i?this.reportLx(a.LX_BIDS_POPUPS.POP_CLOSE,!0,n):this.reportLx(a.LX_BIDS_POPUPS.POP_FINISH,!0,n),this.currentIndex===(null==(e=this.popupData)||null==(p=e.popups)?void 0:p.length)-1&&this.reportLx(a.LX_BIDS_POPUPS.POP_NEXT,!0),this.closePopup(t),this.triggerEventProxy(a.PopupFlowAction.Finish,t),(0,h.reportBannerData)({taskId:this.compIns.mtTaskId,dataType:a.BANNER_STATUS.CLOSE})},P.closePopup=function(t){var e=this;this.popupLog(a.PopupFlowAction.Close,t),this.compIns.setData(a.allCloseObj,(function(){e.popupLog(a.PopupFlowAction.Close,{success:1})}))},P.addLxDataToShow=function(t){var e,p=t.popupKey,o=t.lxData;this.showLxDataMap[p]=o;var i=null!=(e=this.popupData)&&e.newPopup?a.LX_BIDS_NEWPOPUPS.POP_SHOW:a.LX_BIDS_POPUPS.POP_SHOW;this.reportLx(i,!1,o)},P.handlePopupAction=function(t){void 0===t&&(t={});var e=t.detail,p=void 0===e?{}:e,o=p.type,i=p.ext,r=void 0===i?{}:i;if(!o)return this.popupLog("handlePopupError");switch(o){case a.PopupFlowAction.Show:this.addLxDataToShow(r);break;case a.PopupFlowAction.ActiveClick:this.clickPopup(r);break;case a.PopupFlowAction.Finish:this.finishPopup((0,n.default)({},r,{userClick:!0}));break;case a.PopupFlowAction.Jump:this.JumpLanding(r);break;case a.PopupFlowAction.Next:this.nextPop(r);break;case a.PopupFlowAction.Close:this.clickCloseBtn(r);break;default:this.popupLog("handlePopupError",{msg:"不支持的type："+o})}},(0,r.default)(t,[{key:"currentSubPopup",get:function(){var t=(this.popupData||{}).popups;return(void 0===t?[]:t)[this.currentIndex]}}])}();exports.default=new v;
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/de9a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/dedf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=e().yx_req("./1838.js");exports.__esModule=!0;var t=r(e().yx_req("./8e21.js")),a=e().yx_req("./c16e.js"),i=r(e().yx_req("./b232.js")),o=e().yx_req("./bcbb.js"),s=e().yx_req("./da46.js"),n=e().yx_req("./3a6d.js");exports.cateLandingPrefetch={pagePath:"/pages/categorySkuListLanding/index",options:{type:a.PreFetchingType.NAVIGATE},callback:function(e,r){if(!i.default.$poi.getPoiIdStr()){var a=new Error("路由预请求无门店信息");throw a.name="NoPoiInfoOnRouter",a}var g=(0,s.buildParams)({options:r,data:{isLanding:!0,categoryTabPage:!1}});return(0,o.getCategoryList)((0,t.default)({},g,n.isRoutePrefetch),"categoryLandingPrefetch")}};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/dedf.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/e396.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,e=o().yx_req("./1838.js");exports.__esModule=!0;var n=e(o().yx_req("./8e21.js")),i=require("./1a16.js");exports.maicaiqian=new i.PopLogic({popupType:14,name:"买菜钱弹窗",atcionList:[{name:"买菜钱大图弹窗",showPop:function(o){this.popupController.OnePicPop(o)},activeClick:function(){this.nextPop()},popFinish:function(o){return{reason:"close"}}},{name:"买菜钱转盘弹窗",showPop:function(o){this.popupController.openPop("showLotteryWheel",(0,n.default)({},o,{__isMaicaiqian:!0}))},activeClick:function(o){this.nextPop()},popFinish:function(){return this.popupController.refresh(),{reason:"fail"}}},{name:"买菜钱结果弹窗",showPop:function(o){this.popupController.OnePicPop(o)},activeClick:function(o,e){var n=e.jumpUrl;n&&this.popupController.goLandingPage(n),this.popupController.refresh()},popFinish:function(o){return{reason:"success"}}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/e396.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/e9e9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var t=e().yx_req("./2ed2.js"),i=require("./1a16.js"),n=require("./35aa.js");e(),exports.flyRedPackage=new i.PopLogic({popupType:6,name:"天降红包",atcionList:[{name:"天降红包转盘",showPop:function(e){var n=this,o=function(e){var t;return i.PopCreater.createRender(i.PopCreater.createView({size:{width:560,height:750},position:{x:0,y:60}}),i.PopCreater.createTurnTable({background:i.PopCreater.createImg({url:e.bgPic||"https://p1.meituan.net/travelcube/23f2249427df010c5826a8c5a0b1d31e49523.png",size:{width:560,height:858},position:{x:0,y:60}}),btn:i.PopCreater.createImg({url:"https://img.meituan.net/groceryapi/f38e7633238bec14fe7ef2e083e42e5b11614136.png",size:{width:222,height:222},position:{x:0,y:120},tapEvent:"activeClick"}),trunTable:i.PopCreater.createImg({url:"https://img.meituan.net/groceryapi/e81400507a739e22e4e67529fcacdd3b83451850.png",size:{width:471,height:471},position:{x:0,y:120}}),arrow:i.PopCreater.createImg({url:"https://img.meituan.net/groceryapi/9e37253b3f631d45aaf02e2b0731a2174594474.png",size:{width:132,height:132},position:{x:0,y:-143}}),prizeItems:(null==e||null==(t=e.turnTableBlockVOList)?void 0:t.map((function(e,t){return{rotate:60*t,prize:!1,content:[i.PopCreater.createText({content:e.blockInfo,color:"red",fontsize:28,position:{x:0,y:-180}})]}})))||[]}))}(e);this.popupController.showPopByRender(o);var r=o.itemList[1].id;this.startTime=Date.now(),this.sto=setTimeout((function(){n.turned||(t.log.info("[popup][天降红包]自动转动",new Date),n.activeClick({detail:{id:r}}))}),3e3)},activeClick:function(e,i){var o,r=this;if(clearTimeout(this.sto),!this.turned){var u=e.detail.id;if(Date.now()-this.startTime>6e5){var p=i.turnTableBlockVOList.findIndex((function(e){return!1===e.ifAward}));setTimeout((function(){r.useRenderFunc("turnTableAnimation",u,p||0),setTimeout((function(){r.popupController.toast("本次没有抽中哦，下次加油"),r.popFinish()}),5e3)}),2e3)}else t.log.info("[popup][天降红包]转动开始",new Date),this.turned=!0,(0,n.turntableAssign)({tableBlockList:i.turnTableBlockVOList,uniqueId:null==i||null==(o=i.ext)?void 0:o.couponUniqueId}).then((function(e){var n;t.log.info("[popup][天降红包]领劵",new Date);var o=e.targetBlockId,p=void 0===o?(null==i||null==(n=i.turnTableBlockVOList)?void 0:n.findIndex((function(e){return!1===e.ifAward})))||0:o,a=e.popupCouponInfo,c=void 0===a?{}:a;setTimeout((function(){r.useRenderFunc("turnTableAnimation",u,p||0),setTimeout((function(){t.log.info("[popup][天降红包]转动完毕",new Date),r.nextPop(c)}),5e3)}),200)})).catch((function(e){var t=i.turnTableBlockVOList.findIndex((function(e){return!1===e.ifAward}));setTimeout((function(){r.useRenderFunc("turnTableAnimation",u,t||0),setTimeout((function(){r.popupController.toast("本次没有抽中哦，下次加油"),r.popFinish()}),5e3)}),2e3)}))}},popFinish:function(){clearTimeout(null==this?void 0:this.sto)}},{name:"天降红包弹窗",showPop:function(e){var t;e.couponUserV4List||(this.popupController.toast("本次没有抽中哦，下次加油"),this.popFinish()),e.couponList=null==e||null==(t=e.couponUserV4List)?void 0:t.map((function(e){return 1===e.reducePriceType&&(e.reducePriceType=2),{reducePriceType:e.reducePriceType,reducePrice:e.reducePrice,title:e.title,validTime:e.validTime,priceLimit:e.limit,expireTime:e.countDownTime,platformType:e.platformType}})),this.popupController.openPop("showDropCoupon",e)},activeClick:function(){this.popFinish()}}]});
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/e9e9.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/ea03.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/typeof"),t=require("./_api.js").qw.getApp,r=t().yx_req("./7ad3.js"),a=t().yx_req("./1838.js");exports.__esModule=!0;var o=a(t().yx_req("./5e9d.js")),n=a(t().yx_req("./9af8.js")),s=a(t().yx_req("./8e21.js")),i=a(t().yx_req("./4e91.js")),u=t().yx_req("./6017.js"),d=t().yx_req("./4aa9.js"),l=t().yx_req("./d8af.js"),c=a(t().yx_req("./f818.js")),g=a(t().yx_req("./8a6a.js")),h=t().yx_req("./c16e.js"),p=t().yx_req("./1227.js"),_=(a(t().yx_req("./0807.js")),t().yx_req("./2ed2.js")),f=t().yx_req("./d950.js"),y=G(t().yx_req("./2514.js")),v=t().yx_req("./69aa.js"),P=a(t().yx_req("./f100.js")),m=(t().yx_req("./1fcc.js"),a(t().yx_req("./edab.js"))),x=a(t().yx_req("./9003.js")),S=a(t().yx_req("./fc47.js")),L=a(t().yx_req("./f8ae.js")),O=a(t().yx_req("./8f97.js")),b=(a(t().yx_req("./74f8.js")),t().yx_req("./422a.js")),T=G(t().yx_req("./e898.js")),R=t().yx_req("./93cd.js"),E=a(t().yx_req("./4cba.js")),w=t().yx_req("./b1d6.js"),C=t().yx_req("./e809.js"),k=t().yx_req("./e7d0.js"),j=t().yx_req("./cd87.js"),A=t().yx_req("./048a.js"),I=t().yx_req("./b15b.js"),N=t().yx_req("./3cec.js"),q=t().yx_req("./cce3.js"),M=a(t().yx_req("./9e84.js")),U=t().yx_req("./ef89.js"),H=t().yx_req("./c57f.js"),$=t().yx_req("./5561.js"),D=t().yx_req("./d9ee.js"),B=t().yx_req("./6c7e.js"),F=t().yx_req("./d667.js"),W=a(t().yx_req("./b232.js")),V=a(t().yx_req("./cba2.js")),J=t().yx_req("./76a9.js");function Y(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(Y=function(e){return e?r:t})(e)}function G(t,r){if(!r&&t&&t.__esModule)return t;if(null===t||"object"!=e(t)&&"function"!=typeof t)return{default:t};var a=Y(r);if(a&&a.has(t))return a.get(t);var o={__proto__:null},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in t)if("default"!==s&&{}.hasOwnProperty.call(t,s)){var i=n?Object.getOwnPropertyDescriptor(t,s):null;i&&(i.get||i.set)?Object.defineProperty(o,s,i):o[s]=t[s]}return o.default=t,a&&a.set(t,o),o}var K=["pages/submitOrder/index","pages/paySuccess/index"],X=i.default.pageLifeCycleInterceptor(),z=t(),Q=1,Z=-999,ee=[x.default,m.default,S.default,h.behavior].reduce((function(e,t){return t.data&&(e.data=(0,s.default)({},e.data,t.data)),t.methods?(0,s.default)({},e,t.methods):e}),{}),te="[base]",re=["pages/categorySkuList/index","pages/categorySkuListLanding/index","pages/main-village/index"];exports.default=function(e,a){var i=new L.default("base"),m=e,x=m.onLoad,S=m.onUnload,Y=m.onShareAppMessage,G=m.onShow,ae=m.onHide,oe=m.onReady,ne=m.onPullDownRefresh,se=m.onReachBottom,ie=m.onTabItemTap,ue=m.onPoiInfoUpdated,de=void 0===ue?function(){}:ue,le=m.onPoiInfoConfirmed,ce=void 0===le?function(){}:le,ge=m.useMvReport,he=void 0===ge||ge,pe=m.__navigationBarColor__,_e=void 0===pe?null:pe,fe=m.__navigationBarTitle__,ye=void 0===fe?null:fe,ve=(m.onBeforeUnload,{pageHidden:!1,pageUnloaded:!1,networkStatus:{},__navigationBarColor__:_e,__navigationBarTitle__:ye,_timer:null,_toMap:null,_toPending:0,_toCount:0,__fstDetail__:{},resetToMapIfNeeded:function(){(!this._toMap||0===this._toPending&&this._toCount>100)&&(this._toMap=Object.create(null),this._toCount=0)},fstCallBack:function(e){(0,k.recordFst)(e.fstEndTime,e.pageId)},setTimeout:function(e){function t(t,r){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}((function(e,t){var r=this;this.resetToMapIfNeeded();var a=this._toMap;this._toPending+=1,this._toCount+=1;var o=setTimeout((function(){r._toPending-=1,a[o]=null,r.resetToMapIfNeeded(),e()}),t);return a[o]=o,o})),clearTimeout:function(e){function t(t){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}((function(e){var t=this._toMap;t&&t[e]&&(this._toPending-=1,t[e]=null,this.resetToMapIfNeeded()),clearTimeout(e)})),cleanTimeouts:function(){var e=this._toMap;if(e){for(var t=Object.keys(e),r=t.length-1;r>-1;--r){var a=e[t[r]];null!==a&&clearTimeout(a)}this._toMap=null}},setCustomStyle:function(e){var r=this;try{e&&(this.__navigationBarColor__=e.__navigationBarColor__||null,this.__navigationBarTitle__=e.__navigationBarTitle__||null),this.clearTimeout(this._timer),this._timer=this.setTimeout((function(){var e,a;r.route===(null==(e=t())||null==(a=e.page())?void 0:a.route)&&(r.__navigationBarColor__&&J.setNavigationBarColor(r.__navigationBarColor__),r.__navigationBarTitle__&&J.setNavigationBarTitle(r.__navigationBarTitle__))}),500)}catch(e){_.log.warn("设置自定义样式错误: "+e)}},getNetworkTypeAsync:function(e){var t=this;J.getNetworkType&&(0,B.wx2promiseify)(J.getNetworkType).then((function(r){switch(t.networkStatus.setNetworkType(r.networkType),z.getModule("cat").setNetworkType(r.networkType),r.networkType){case"无网络":case"none":t.error({show:!0,type:"no_network",code:E.default.NONETWORK,source:"base",ok:function(){(0,T.poiLogger)("getNetworkTypeAsync no_network  ok"),t.onLoad(t.onLoadArgs),t.onShow(t.onShowArgs),e&&e(),t.error(!1)}})}}),(function(e){}))},showError:function(e,t,r,a){var o=this;void 0===e&&(e="no_network"),void 0===t&&(t=E.default.NONETWORK),void 0===r&&(r={}),this.error((0,s.default)({show:!0,type:e,code:t,from:"base"},r,{ok:function(){var e;null!=(e=r)&&e.forceRelaunch?((0,$.setStopReportFlag)(!0),J.reLaunch({url:"/"+o.route})):(o.onLoad(o.onLoadArgs),o.onShow(o.onShowArgs),o.error(!1)),a&&a()}}))},initEvents:function(){var e=this;i.updateFrom(this.route),i.injectJudges((function(r){var a=r;return r.type&&(a=r.extra||{}),e.route===t().page().route&&a&&a.poiIdStr}));var r=i.deferredCallback((function(t,r){(0,D.checkDegrade)({from:"onPoiInfoUpdated",respData:r}),de.call(e,t,r),e.clearMD5Arr()}));this.onPoiUpdated=function(a,o){var n=!1;r(a,o),e.route===t().page().route&&(n=!0,e.lxPv(void 0)),e.$curPoiIdStr&&_.log.info("onPoiUpdated poiIdStr==> "+(null==a?void 0:a.poiIdStr)+" route = "+e.route+" reprotPV="+n),z.$cart.refreshCart(),z.$cart.getGlobalSkuqty()},A.SOURCE_LAYER_WHITE_LIST.includes(this.route)&&(this.hideSourceLayer=function(t){e.setData({hideSourceLayer:t})},y.default.on(v.ON_HIDE_SOURCE_LAYER,this.hideSourceLayer)),y.default.on(v.POI_ON_UPDATED,this.onPoiUpdated),y.default.on(y.CONTANTS.HTTP_CODE_ERROR,this.handlerHttpCodeError),this.basePageLoginFinish=function(){(0,F.toggleTabbarOnLoginStatusChange)()},this.basePageLoginOut=function(){setTimeout((function(){(0,F.toggleTabbarOnLoginStatusChange)()}),50)},y.default.on(v.LOGIN_FINISH,this.basePageLoginFinish),y.default.on(v.LOGIN_OUT,this.basePageLoginOut)},handlerHttpCodeError:function(e){_.log.warn(te,"handlerHttpCodeError","参数："+e);var r,a,o,n,s="",i="",u="";switch(e){case 403:u=s="forbidden",i=E.default.FORBIDDEN;break;case E.default.NONETWORK:u=s="no_network",i=E.default.NONETWORK;break;case E.default.SERVERERROR:u=s="server_error",i=E.default.SERVERERROR;break;case E.default.JSERROR:s="js_error",i=E.default.JSERROR;break;case E.default.JSERROR_UNRECOVERABLE:s="js_error_unrecoverable",i=E.default.JSERROR_UNRECOVERABLE;break;case E.default.LOWPERFORMANCE:s="low_performance",i=E.default.LOWPERFORMANCE;break;case E.default.HTTPTIMEOUT:u=s="time_out",i=E.default.HTTPTIMEOUT}s&&i&&(u&&(null==(r=t())||null==(a=r.$cat)||a.reportCustomMetrics("network_no_data_page",1,{type:u,route:null==(o=t())||null==(n=o.page())?void 0:n.route})),this.showError(s,i,{title:"",message:"",showImage:""}))},offEvents:function(){this.originPageOnLoad&&poiEventHandler.removeHandler(PoiEventType.updated,this.originPageOnLoad),this.originPageOnShow&&poiEventHandler.removeHandler(PoiEventType.updated,this.originPageOnShow),this.onPoiUpdated&&y.default.off(v.POI_ON_UPDATED,this.onPoiUpdated),y.default.off(y.CONTANTS.HTTP_CODE_ERROR,this.handlerHttpCodeError),this.hideSourceLayer&&y.default.off(v.ON_HIDE_SOURCE_LAYER,this.hideSourceLayer),this.basePageLoginFinish&&y.default.off(v.LOGIN_FINISH,this.basePageLoginFinish),this.basePageLoginOut&&y.default.off(v.LOGIN_OUT,this.basePageLoginOut)},checkRedirect:function(){var e,t,r,a,o=z.lastShowPage,n="subPackages/yodaPage/pages/yoda/modules/index/index"===o||"subPackages/yodaPage/pages/yoda/modules/index/public"===o,s=z.pages().length;null!=(e=z)&&null!=(t=e.$poi)&&t.getPoiIdStr()||!(n||(0,O.default)(z.lastShowPage)&&!(0,O.default)(this.route))||z.lastPagesLength-s!=1||((0,T.poiLogger)("当前门店："+(null==(r=z)||null==(a=r.$poi)?void 0:a.getPoiIdStr()),"上一个页面？"+z.lastShowPage,"当前页在？"+this.route),T.default.execPoi()),z.lastShowPage=this.route,z.lastPagesLength=s},compatibleIosExecPoi:function(e){void 0===e&&(e={})},zoomableOnREMUpdate:function(){},onLoad:function(e){var a=this;return(0,n.default)(r.mark((function o(){var n,s,u,d,l,c;return r.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:_.log.warn(te,"「onLoad」","参数: "+JSON.stringify(e)),i.resetCallbacks("onLoad"),(0,U.proxyPageSetData)(a),z||(z=t()),(0,$.setStopReportFlag)(!1),(0,C.customRecord)("hightTaskStart","app"),(0,j.pageOnLoad)(e),(0,C.customRecord)("hightTaskEnd","app"),(0,k.setPageListener)(a),(0,C.setPage)(a),(0,C.record)("pageOnLoadStart"),(0,k.recordPage)("pageOnLoadStart");try{z.$lxLog.lxBindCurrentPage(a)}catch(e){_.log.error("onLoad app.$lxLog 发生错误："+e)}(0,p.setPage)(a);try{e&&e.utm_term&&e.extraParams&&(e.utm_term=decodeURIComponent(e.utm_term),e.extraParams=decodeURIComponent(e.extraParams))}catch(e){_.log.error("onLoad utm_term extraParams 发生错误："+e)}try{z.currentRoute=a.route}catch(e){_.log.error("onLoad app.currentRoute 发生错误："+e)}h.behavior.onLoad.call(a,e),a.route=a.route||(null==(n=a.page)?void 0:n.route),r.prev=18,"pages/index/index"!==a.route&&(0,f.forceStop)(),a._pageCount=++Q,a.page&&(a.page._pageCount=a._pageCount),s={__route:a.route||a.page.route,_pageCount:a._pageCount||a.page._pageCount,iconPosition:0,sourceLayerEnabled:A.SOURCE_LAYER_WHITE_LIST.includes(a.route),skinClass:M.default.skinClass,__popCount:0},u=re.includes(a.route),he&&"pages/index/index"!==a.route&&!u&&(s.__mvHandler=a.mvHandler.bind(a)),"pages/index/index"===a.route&&a.saveNextState?(a.setData({__mvHandler:a.mvHandler.bind(a)}),a.__mvHandler=a.mvHandler.bind(a),a.saveNextState(s)):u||a.setData(s),a.onLoadArgs=e,a.pageUnloaded=!1,a.pageHidden=!1,a.pageUnloaded=!1,a.networkStatus=P.default.getModule("networkStatus"),a._toMap=null,a._toPending=0,a._toCount=0,a.__pageLoadTime__=Date.now(),d=!1;try{l=z.$systemInfo.isPC(),d=l&&!0}catch(e){}if(!d){r.next=40;break}return J.redirectTo({url:"/youxuan/pages/pcDrop/index"}),r.abrupt("return");case 40:x&&x.call(a,e),u&&(a.saveNextState?a.saveNextState(s):a.setData(s)),a.initEvents(),(-1===K.indexOf(a.route)||e.needPoiUpdate)&&(a.compatibleIosExecPoi(e),T.default.judgeAndExecPoi({path:a.route,options:e,onPoiInfoUpdated:function(e,t){void 0===t&&(t={}),W.default.$firstPoiUpdated=!0;try{de.call(a,e,t)}catch(e){(0,T.poiLogger)("error","onPoiInfoUpdated方法报错，页面："+a.route+" e",e)}},onPoiInfoConfirmed:function(e,t){var r;void 0===t&&(t={}),(0,T.poiLogger)("门店确认后执行",{isConfirmed:t.isConfirmed,toggleSource:null==(r=t)?void 0:r.toggleSource}),V.default.shouldProtocol(a.route)&&t.isConfirmed&&z.$router.proxyActivity.runInterceptor(e,t);try{ce.call(a,e,t)}catch(e){(0,T.poiLogger)("error","onPoiInfoConfirmed方法报错，页面："+a.route)}}})),r.next=51;break;case 46:r.prev=46,r.t0=r.catch(18),_.log.error(te,"「onLoad "+(a.route||a.page.route)+"」 error",null==r.t0?void 0:r.t0.message,"参数: "+JSON.stringify(e)),(null==(c=z.$cat)?void 0:c.reportCustomMetrics)&&z.$cat.reportCustomMetrics(b.YXReportTarget.ONLOAD_ERROR,b.ReportValue.FAILED);case 51:g.default.getCurrentLocationInfo(),a.setFstTags(),(0,C.record)("pageOnLoadEnd"),(0,k.recordPage)("pageOnLoadEnd"),(0,w.reportRouterPath)();case 56:case"end":return r.stop()}}),o,null,[[18,46]])})))()},onShareAppMessage:function(){var e=(0,R.genShareId)();if(Y&&"function"==typeof Y){for(var t=arguments.length,r=new Array(t),a=0;a<t;a++)r[a]=arguments[a];var o=Y.apply(this,r)||{};o&&o.path&&(o.path=(0,R.linkSharePath)(o.path,e));try{var n=r[0]||{},i=n.from,u=void 0===i?"":i,d=n.sharePageObject,l=void 0===d?"":d,c=n.shareButtonObject,g=void 0===c?"":c,h=n.sharePosition,p=void 0===h?"":h,f=n.skuList,y=n.shareSkuId,v=void 0===y?"":y,P=n.target,m=void 0===P?{}:P,x=n.shareExtra,S=void 0===x?null:x,L=-1,O="",b=null,T=null;"menu"===u?(L=0,O=l,b=S):"button"===u&&(m.dataset&&(m.dataset.shareButtonObject||m.dataset.sharePosition)?(L=m.dataset.sharePosition,O=m.dataset.shareButtonObject):(L=p,O=g),b=m.dataset.shareExtra||S||o.shareExtra||Z,T=m.dataset.skuList||f||o.skuList||Z);var E,w,C=this.parseUrlParams(o.path)||{},k=C.sku_id,j=C.scid,A=(o||{}).extraParams;j?z.$lxLog.mc("b_youxuan_cshare_mc",(0,s.default)({},A,{shareid:e,share_type:"url",share_pos:L,share_object:O,sku_id:k||(null==m||null==(E=m.dataset)?void 0:E.shareSkuId)||v||Z,sku_list:T||Z,share_extra:b||Z}),{cid:j}):z.$lxLog.mc("b_youxuan_cshare_mc",(0,s.default)({},A,{shareid:e,share_type:"url",share_pos:L,share_object:O,sku_id:k||(null==m||null==(w=m.dataset)?void 0:w.shareSkuId)||Z,sku_list:T||Z,share_extra:b||Z}))}catch(e){_.log.error("分享的模块位置-微信自定义分享-埋点上报错误(在base.js => onShareAppMessage方法里)："+e)}try{var I=(0,R.getLeaderShareParams)((0,R.getShareUrlParams)(o.path));(0,q.shareReport)(I)}catch(e){_.log.error("团长激励-微信自定义分享-埋点上报错误(在base.js => onShareAppMessage方法里)："+e)}return _.log.warn("[common-share]: res "+JSON.stringify(o)+"."),o}z.$lxLog.mc("b_youxuan_cshare_mc",{shareid:e,share_type:"url"}),_.log.warn(te,"onShareAppMessage "+this.route+"」");var N=this.route||"unknown",M=z.$lxLog.genLxShareParam(this.route,{from:"from_share_"+N}),U=M.queryString,H=M.requestId,$="/pages/index/index?"+U;$=(0,R.linkSharePath)($,e),_.log.info("base: onShareAppMessage -> path",$),z.$lxLog.mc("b_youxuan_y5g64pno_mc",{share_url:$},{requestId:H});try{var D=(0,R.getLeaderShareParams)((0,R.getShareUrlParams)($));(0,q.shareReport)(D)}catch(e){_.log.error("团长激励-微信默认分享-埋点上报错误(在base.js => onShareAppMessage方法里)："+e)}return{title:"美团优选",path:$}},parseUrlParams:function(e){try{if(e){var t={},r=e.indexOf("?");return e.slice(r+1).split("&").forEach((function(e){if(e){var r=e.split("="),a=(0,o.default)(r,2),n=a[0],s=a[1];t[n]=s}})),t}}catch(e){}},lxPv:function(e){if(void 0===e&&(e={}),this.route){var t=this.getMorePVOptions();z.$lxLog.pvByRoute(this.route,(0,s.default)({custom:t},e))}},onReady:function(e){(0,C.record)("pageOnReadyStart"),(0,k.recordPage)("pageOnReadyStart"),(0,j.pageOnReady)(e),oe&&oe.call(this,e)},onShow:function(e){var r,a,o=this;(0,H.pageOnShow)(this),(0,I.setCustomTab)(this),(0,F.toggleTabbarOnLoginStatusChange)({onlyShow:!0}),(0,C.record)("pageOnShowStart"),(0,k.recordPage)("pageOnShowStart"),(0,j.pageOnShow)(),z.$lxLog.lxBindCurrentPage(this),z.currentRoute=this.route,this.lxPv(),t().$lxLog.needPreventPvForPopup=!1,null!=(r=z.$cat)&&r.reportCustomMetricsV2&&z.$cat.reportCustomMetricsV2(b.YXReportTarget.YXPV,b.ReportValue.SUCCESS,{pageUrl:this.route||"",sampleRate:.1,isLaunch:this.route===(null==(a=(0,N.getAppLaunchOp)())?void 0:a.path)?1:0}),this.checkRedirect(),this.getNetworkTypeAsync(),this.onShowArgs=e,function(){if(o.setCustomStyle(),G)try{G.call(o,e)}catch(e){_.log.warn(te,"onShow err "+o.route+"」",e)}o.pageHidden=!1}(),z.$router.proxyActivity.proxyDefferor.execDeferredCallbacks(),i.execDeferredCallbacks(),z.$router.setHistory(this.route),(0,C.record)("pageOnShowEnd"),(0,k.recordPage)("pageOnShowEnd")},onReachBottom:function(){se&&se.call(this)},onHide:function(){(0,N.setPageLeave)(1),(0,j.pageOnHidden)(),(0,H.pageOnHide)(this),T.default.resetPendingData(this.route+"-onHide"),(0,f.forceStop)(),ae&&ae.call(this),(0,C.tagHidden)(),this.pageHidden=!0,z.$cat.reportAllRightNow(),this.clearHttpTimer(),t().$router.setLastPage(this.route),t().$login.updateLoginBackPath(this.route),(0,k.reportMetricsForImg)(.01),(0,D.clearDegradeThrottle)()},onUnload:function(){(0,N.setPageLeave)(1),(0,N.setParameter)("isWarmLaunch",!1),(0,N.setAppDisabledScreen)(!1),c.default.clearPageOperator(this.route),this.cleanTimeouts(),this.removeAllEventListener(),this.offEvents(),(0,p.delPage)(this),S&&S.call(this),this.pageUnloaded=!0,this.clearMD5Arr(),this.clearHttpTimer(),z.$router.setLastPage(this.route),z.$router.popHistory(this.route),z.$login.handlePageUnload(this.route),(0,k.clear)();try{T.default.onUnload(this.route)}catch(e){_.log.warn(te,"poiControler onUnload "+e+"」")}},onPullDownRefresh:function(e){this.clearMD5Arr(),ne&&ne.call(this,e)},onTabItemTap:function(e){z.$event.emit(z.$event.CONTANTS.CLOSE_SUBMIT_POPUP,{show:!1}),z.$event.emit(z.$event.CONTANTS.CLOSE_CART_SUBMIT_POPUP,{detail:{needRefresh:!1}}),"pages/cart/index"!==(null==e?void 0:e.pagePath)&&z.$event.emit("CLEAR_CART_REQ_STATE"),z.$event.emit(z.$event.CONTANTS.TAB_ITEM_TAP,e),ie&&ie.call(this,e)},bindCurrentPage:function(e){var t=(e.detail||{}).fn;(void 0===t?function(){}:t)(this)},setFstTags:function(){try{this.fstTags=(0,s.default)({},this.fstTags||{},(0,w.getPerformanceExtraData)()),this.fspTags=this.fstTags}catch(e){}},clearHttpTimer:function(){var e=(P.default.getModule("http")||{}).httpTimer;e&&e.clearAllTimer()},showNoLocationModal:function(e){var a=this;return(0,n.default)(r.mark((function o(){var s,i,u,d,l,c,g,h,p,f;return r.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(void 0===e&&(e={}),(i=e).retry=0,u=null==(s=t().page())?void 0:s.selectComponent("#multi_poi_modal")){o.next=7;break}return o.abrupt("return",new Promise((function(e){a.setData({showMultiPoiModal:!0},(0,n.default)(r.mark((function t(){var o;return r.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i.retry){t.next=8;break}return i.retry=1,t.next=4,a.showNoLocationModal(i);case 4:o=t.sent,e(o),t.next=9;break;case 8:_.log.error("base showNoLocationModal "+i.retry);case 9:case"end":return t.stop()}}),t)}))))})));case 7:return l=(d=e).title,c=d.message,g=d.refreshPoi,h=d.needToHomePage,p=void 0===h||h,o.prev=8,o.next=11,u.showNoLocationModal({title:l,message:c,refreshPoi:g,needToHomePage:p});case 11:return f=o.sent,o.abrupt("return",f);case 15:return o.prev=15,o.t0=o.catch(8),o.abrupt("return",null);case 19:case"end":return o.stop()}}),o,null,[[8,15]])})))()}}),Pe=(0,s.default)({platform:"wxmt"},e.data,ee.data),me=["isPrototypeOf","hasOwnProperty","propertyIsEnumerable","toString","valueOf","toLocaleString","nv_toString","nv_toValue","nv_constructor"];!function e(t){Object.getOwnPropertyNames(t).forEach((function(e){try{"constructor"!==e&&!e.startsWith("__")&&!me.includes(e)&&Object.defineProperty(t,e,{enumerable:!0})}catch(e){}}));var r=Object.getPrototypeOf(t);r&&r!==Object&&e(r)}(e.constructor.prototype),((e=Object.assign(e,ve,ee,{data:Pe})).__isHomePage||e.__isSkuDetailPage||e.__isPaySuccessPage||e.__isUserCenterPage||e.__isCouponList||e.__isArk||e.__enablePageReady)&&(e.data.__isPageReady=!1),void 0===e.data._showErrorCode&&(e.data._showErrorCode=!0);var xe={onShareAppMessage:function(){var e=this.route||"unknown",t=z.$lxLog.genLxShareParam(this.route,{from:"from_share_"+e}),r=t.queryString,a=t.requestId,o="/pages/index/index?"+r;return _.log.info("base: onShareAppMessage -> path",o),z.$lxLog.mc("b_youxuan_y5g64pno_mc",{share_url:o},{requestId:a}),{title:"美团优选",path:o}},getMorePVOptions:function(){var e={};return this.onLoadArgs&&this.onLoadArgs.shareWay&&(e.shareWay=this.onLoadArgs.shareWay),this.onLoadArgs&&this.onLoadArgs.cookbookId&&(e.cookbook_id=this.onLoadArgs.cookbookId,e.refer_page_module=""),this.onLoadArgs&&this.onLoadArgs.g&&(e.activity_id="g="+this.onLoadArgs.g,e.title=this.data.title),this.onLoadArgs&&this.onLoadArgs.resourceCode?e.resourceCode=this.onLoadArgs.resourceCode:e.resourceCode=Z,["pages/index/index","pages/main/index"].includes(this.route)&&(e.abtest="c"),"subPackages/standardLanding/pages/rankList/index"===this.route&&(e.subject_id=this.onLoadArgs.themeId),e}};return Object.keys(xe).forEach((function(t){e[t]||(e[t]=xe[t])})),(0,u.metricsPage)((0,l.page)(X(e)),(function(e){return(0,d.page)(e,a)}))};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/ea03.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/eae0.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),r=e().yx_req("./1838.js");exports.__esModule=!0;var a,u=r(e().yx_req("./8e21.js")),n=r(e().yx_req("./9af8.js")),s=e().yx_req("./c16e.js"),o=r(e().yx_req("./b232.js")),d=require("./217a.js"),i=r(require("./55b5.js")),c=e().yx_req("./3a6d.js");exports.skuCommentPrefetch={pagePath:"/subPackages/skuComment/pages/list/index",options:{type:s.PreFetchingType.NAVIGATE},callback:(a=(0,n.default)(t.mark((function e(r,a){var n,s,p;return t.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o.default.$poi&&o.default.$poi.getPoiIdStr()){e.next=4;break}throw(n=new Error("路由预请求无门店信息")).name="NoPoiInfoOnRouter",n;case 4:return s=(0,u.default)({type:2,offset:0,limit:15,needReviewLabel:!0,poiId:i.default.getCurrentPoiId(),poiIdStr:i.default.getCurrentPoiIdStr(),skuId:i.default.convertSkuId(a),tagId:i.default.convertTagId(a),orderByType:i.default.convertOrderByType(a)},c.isRoutePrefetch),e.next=7,Promise.all([(0,d.getSkuReviewListV1)(s),(0,d.commentGetSkuDetail)({skuId:i.default.convertSkuId(a),scene:a.scene,productPattern:i.default.convertProductPattern(a)||1})]);case 7:return p=e.sent,e.abrupt("return",p);case 9:case"end":return e.stop()}}),e)}))),function(e,t){return a.apply(this,arguments)})};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/eae0.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/ec4d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,r=o().yx_req("./1838.js");exports.__esModule=!0;var a=r(o().yx_req("./741a.js")),u=o().yx_req("./15e3.js");exports.default=function(o){function r(r){var a,u;u=o.call(this,r)||this;var s=(null==r||null==(a=r.popData)?void 0:a.resourceInfos)||{},t=s.jumpUrl,e=s.mvBid,i=s.mcBid,n={activity_status:((null==r?void 0:r.popData)||{}).status,popup_id:7};return u.popList=[{name:"首页-营销图片弹窗",lxConfig:{mv:e||"b_youxuan_urz6xyvx_mv",mc:i||"b_youxuan_l5c4zmft_mc",mcParams:n,mvParams:n},showPop:function(o){var r=((null==o?void 0:o.resourceInfos)||{}).picUrl;u.showPop("showImagePop",{picUrl:r,jumpUrl:t})},handler:function(){t?u.goto(t):u.finish()}}],u}return(0,a.default)(r,o),r}(u.PopManager);
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/ec4d.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/eea4.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp;exports.__esModule=!0;var t=require("./0e73.js"),o=e().yx_req("./2ed2.js"),r=e().yx_req("./5c4b.js"),i=e();exports.default={5:[void 0,{lxData:{toast_name:"新人专享品礼包"},activeClick:function(e){(0,t.doNewCustomerDraw)({poiId:i.$poi.getPoiId(),poiIdStr:i.$poi.getPoiIdStr()}).then((function(e){0!==(null==e?void 0:e.code)&&(0,r.toast)((null==e?void 0:e.message)||"更新新人权益出错")})).catch((function(e){return o.log.error("更新新人权益出错:",e)})),e.triggerEvent("popupAction",{type:r.PopupFlowAction.Next})}}]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/eea4.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/f19a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp;exports.__esModule=!0;var e=require("./0e73.js"),o=t().yx_req("./5c4b.js"),p=t();exports.default={5:[{lxData:{toast_name:"新人专享品礼包-大图弹窗"},activeClick:function(t,r){(0,e.getUserRights)({poiId:p.$poi.getPoiId(),poiIdStr:p.$poi.getPoiIdStr()}).then((function(e){var p=e.newUser,i=e.percentRight;p?i?((0,o.toast)("您今日已经领过新人专享价权益哦，快去抢购商品吧"),t.triggerEvent("popupAction",{type:o.PopupFlowAction.Jump,ext:{url:r.jumpUrl||"igrocery://www.grocery.com/centBuy"}})):t.triggerEvent("popupAction",{type:o.PopupFlowAction.Next}):((0,o.toast)(o.TOAST_NOT_NEWSER),t.triggerEvent("popupAction",{type:o.PopupFlowAction.Finish,ext:{newUser:!1}}))}))}}]};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/f19a.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/f905.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=e().yx_req("./7ad3.js"),a=e().yx_req("./1838.js");exports.__esModule=!0,exports.default=void 0,exports.getCentBuyBody=l,exports.getCentBuyPageDetail=c;var t,o=a(e().yx_req("./9af8.js")),s=a(e().yx_req("./8e21.js")),n=e().yx_req("./c16e.js"),i=a(e().yx_req("./74f8.js")),u=e().yx_req("./2ed2.js"),p=e().yx_req("./009f.js"),d=e().yx_req("./3a6d.js");function l(r,a,t){var o,n,i;void 0===a&&(a={}),void 0===t&&(t={});var p=e(),l={};try{if(r.utm_term){var c=r.utm_term&&JSON.parse(r.utm_term)||{};l.recallType=c.extra_params&&c.extra_params.recallType||"",l.share_type=c.share_type||"",l.suid=c.suid||""}else{var h,g,m,y,f=p.$appShowOptions.query||{};l.recallType=(null==f||null==(h=f.extendParams)||null==(g=h.extraParams)?void 0:g.recallType)||"",l.share_type=(null==f||null==(m=f.extendParams)?void 0:m.share_type)||"",l.suid=(null==f||null==(y=f.extendParams)?void 0:y.suid)||""}}catch(e){u.log.error("dealBuOption function error: "+e)}if(null!=(o=a)&&o.groupShareParams&&(l=a.groupShareParams),"garden"===(null==r?void 0:r.pendant)&&(r.pendant=void 0),null!=r&&r.priorSkuIds&&null!=r&&r.clickSkuId){var S=r.clickSkuId,I=r.priorSkuIds,P=decodeURIComponent(I);r.priorSkuIds=S+","+P.split(",").filter((function(e){return e!==S})).join(",")}u.log.info("新人落地页，构建主接口params，poi: "+p.$poi.getPoiIdStr());var _=(0,s.default)({poiId:p.$poi.getPoiId(),poiIdStr:p.$poi.getPoiIdStr(),pendant:r.pendant,clickSkuId:(null==r?void 0:r.clickSkuId)||"",priorSkuIds:decodeURIComponent((null==r?void 0:r.priorSkuIds)||""),sessionId:(null==r?void 0:r.sessionId)||"",drawCard:!0},l,p.$systemInfo.getLocation(),t,{isRoutePrefetch:!(null==(n=a)||!n.isPrefetch)&&d.isRoutePrefetch.isRoutePrefetch},r.isDirect?function(e){var r={};return e.hightLighted||(r.topSkuIds=e.jumpWithSkuIds||e.jumpWithSkuId||(e.searchSkuIds||"").split(",").slice(0,1).join(",")||"",r.topSkuStrIds=e.jumpWithSkuIdStrs||e.jumpWithSkuIdStr||"",r.shareSource="other","grouphead"===e.sfrom?r.shareSource="group":"1"===e.sfrom?r.shareSource="helper":"2"===e.sfrom&&(r.shareSource="user"),r.shareUserId=e.shareUserId||e.suid,e.hightLighted=!0),r}(null==p||null==(i=p.$appShowOptions)?void 0:i.shareOptions):{});null!=r&&r.app_adType&&null!=r&&r.app_adParams&&(_.adType=null==r?void 0:r.app_adType,_.adParams=null==r?void 0:r.app_adParams);var v=p.$appShowOptions.query||{};return(v.ad_type||v.ad_params)&&(_.adType=v.ad_type,_.adParams=v.ad_params),_}function c(e){try{if(e&&!e.sceneValue){var r=i.default.getAlgoParams();e.sceneValue=r}}catch(e){u.log.error("getCentBuyPageDetail error",e)}return(0,p.get)({url:"/activity/interact/newCustomer/aggregate/landingPage/main",params:e,reportUrl:e.pageReqToken?"low-price/page":"low-price/page_fy",setting:{encryptParams:["homepageLng","homepageLat"]}})}exports.default={pagePath:"/subPackages/centBuy/pages/index",options:{type:n.PreFetchingType.NAVIGATE},callback:(t=(0,o.default)(r.mark((function e(a,t){var o,s,n;return r.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.$poi&&a.$poi.getPoiIdStr()){e.next=4;break}throw(o=new Error("[centBuy] no POI!]")).name="NoPoiInfoOnRouter",o;case 4:return s=l(t,{isPrefetch:!0},{limit:6,offset:0,usePageReqToken:!0,subscribeSceneCode:"ABCDXY"}),e.next=7,c(s);case 7:return n=e.sent,e.abrupt("return",n);case 9:case"end":return e.stop()}}),e)}))),function(e,r){return t.apply(this,arguments)})};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/f905.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("asyncPackages/standardLanding/fedd.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp;exports.__esModule=!0,exports.collectVoucher=function(t){return(0,e.post)({url:"/activity/interact/couponcenter/takeCouponWithTrade",body:{actionType:t.actionType,lotteryAssignIds:[t.lotteryAssignIds],exhibitionPage:t.exhibitionPage,riskParams:t.riskParams}})},exports.default=void 0,exports.getQuestionInfo=o,exports.submitAnswer=function(t){return(0,e.post)({url:"/core/qa/answer/post",body:t,setting:{domain:(0,i.getExhibitionDomain)()}})};var e=t().yx_req("./009f.js"),i=t().yx_req("./a47a.js");function o(t){var o=t.questionId;return function(t){return(0,e.post)({url:"/core/qa/answer/edit",body:t,setting:{domain:(0,i.getExhibitionDomain)()}})}({questionId:void 0===o?"-999":o})}exports.default={pagePath:"subPackages/standardLanding/pages/answerEdit/index",callback:o};
},{isPage:false,isComponent:false,currentFile:'asyncPackages/standardLanding/fedd.js'});$gwx43_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_0 || [];
function gz$gwx43_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_0=true;
var x=['./asyncPackages/standardLanding/00a6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/00a6.wxml'] = [$gwx43_XC_0, './asyncPackages/standardLanding/00a6.wxml'];else __wxAppCode__['asyncPackages/standardLanding/00a6.wxml'] = $gwx43_XC_0( './asyncPackages/standardLanding/00a6.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/00a6";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/00a6.js";define("asyncPackages/standardLanding/00a6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,n=t().yx_req("./7ad3.js"),r=t().yx_req("./1838.js"),a=r(t().yx_req("./8e21.js")),i=r(t().yx_req("./9af8.js"));t().yx_req("./b8a1.js")(e)({properties:{countdown:{type:Number,value:5},textStyle:{type:String,value:""},params:{type:Object,value:{}},delay:{type:Number,value:0}},lifetimes:{attached:function(){this.countdownCache=this.data.countdown,this.start()},detached:function(){this.clearTimer()}},pageLifetimes:{hide:function(){this.clearTimer()}},methods:{start:function(){var t=this;return(0,i.default)(n.mark((function e(){return n.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.data.delay){e.next=3;break}return e.next=3,t.delay();case 3:t.countdownStart();case 4:case"end":return e.stop()}}),e)})))()},reStart:function(){var t=this;return(0,i.default)(n.mark((function e(){return n.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({countdown:t.countdownCache},(function(){t.start()}));case 1:case"end":return e.stop()}}),e)})))()},countdownStart:function(){var t=this;return(0,i.default)(n.mark((function e(){return n.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.timer=setTimeout((function(){var e=t.data.countdown;t.setData({countdown:e-1>0?e-1:0}),t.data.countdown>0?t.countdownStart():t.endTimer=setTimeout((function(){t.triggerEvent("countdownEnd",(0,a.default)({},t.data.params))}),500)}),1e3);case 1:case"end":return e.stop()}}),e)})))()},delay:function(){var t=this;return new Promise((function(e){t.delayTimer=setTimeout((function(){e()}),t.data.delay)}))},clearTimer:function(){[this.timer,this.endTimer,this.delayTimer].forEach((function(t){t&&clearTimeout(t)}))}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/00a6.js'});require("asyncPackages/standardLanding/00a6.js");$gwx43_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_1 || [];
function gz$gwx43_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'scene']],[1,'index-rookieCoupon']])
Z([[2,'>'],[[7],[3,'days']],[1,0]])
Z([[2,'==='],[[7],[3,'scene']],[1,'rookie-border']])
Z(z[1])
Z([[2,'==='],[[7],[3,'scene']],[1,'new-rookie-border']])
Z([3,'new-rb-wrap'])
Z(z[1])
Z([[2,'==='],[[7],[3,'scene']],[1,'free-order']])
Z([[2,'==='],[[7],[3,'scene']],[1,'v-market']])
Z([[2,'==='],[[7],[3,'scene']],[1,'index-wheelResult']])
Z([[2,'==='],[[7],[3,'scene']],[1,'cmarket-sideBar']])
Z([[2,'==='],[[7],[3,'scene']],[1,'daily-reward']])
Z([[2,'==='],[[7],[3,'scene']],[1,'coupon-list']])
Z([[7],[3,'showMilliSecond']])
Z([[2,'==='],[[7],[3,'scene']],[1,'custom']])
Z([[2,'==='],[[7],[3,'scene']],[1,'pre-payment-popup']])
Z([[2,'==='],[[7],[3,'scene']],[1,'new-custom']])
Z([[2,'&&'],[[7],[3,'showDays']],[[2,'>'],[[7],[3,'days']],[1,0]]])
Z([[2,'==='],[[7],[3,'scene']],[1,'sku-card-from-group']])
Z([[2,'==='],[[7],[3,'scene']],[1,'normal-count-down']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_1=true;
var x=['./asyncPackages/standardLanding/0506.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_1_1()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var oHB=_v()
_(o4,oHB)
if(_oz(z,1,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
}
var x5=_v()
_(r,x5)
if(_oz(z,2,e,s,gg)){x5.wxVkey=1
var xIB=_v()
_(x5,xIB)
if(_oz(z,3,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
}
var o6=_v()
_(r,o6)
if(_oz(z,4,e,s,gg)){o6.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',5,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,6,e,s,gg)){fKB.wxVkey=1
}
var cLB=_n('slot')
_(oJB,cLB)
fKB.wxXCkey=1
_(o6,oJB)
}
var f7=_v()
_(r,f7)
if(_oz(z,7,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(r,c8)
if(_oz(z,8,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(r,h9)
if(_oz(z,9,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(r,o0)
if(_oz(z,10,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(r,cAB)
if(_oz(z,11,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(r,oBB)
if(_oz(z,12,e,s,gg)){oBB.wxVkey=1
var hMB=_v()
_(oBB,hMB)
if(_oz(z,13,e,s,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
}
var lCB=_v()
_(r,lCB)
if(_oz(z,14,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(r,aDB)
if(_oz(z,15,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(r,tEB)
if(_oz(z,16,e,s,gg)){tEB.wxVkey=1
var oNB=_v()
_(tEB,oNB)
if(_oz(z,17,e,s,gg)){oNB.wxVkey=1
}
oNB.wxXCkey=1
}
var eFB=_v()
_(r,eFB)
if(_oz(z,18,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(r,bGB)
if(_oz(z,19,e,s,gg)){bGB.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0506.wxml'] = [$gwx43_XC_1, './asyncPackages/standardLanding/0506.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0506.wxml'] = $gwx43_XC_1( './asyncPackages/standardLanding/0506.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/0506";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/0506.js";define("asyncPackages/standardLanding/0506.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js"),s=require("./24f9.js"),i=q(e().yx_req("./9bd9.js"));e().yx_req("./b8a1.js")(r),(0,s.defineComponent)((0,i.default)());
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/0506.js'});require("asyncPackages/standardLanding/0506.js");$gwx43_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_2 || [];
function gz$gwx43_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 88rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'1090rpx']]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_2=true;
var x=['./asyncPackages/standardLanding/06c4.wxml','./8fea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_2_1()
var oPB=e_[x[0]].i
_ai(oPB,x[1],e_,x[0],1,1)
var lQB=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',5,e,s,gg)
var tSB=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(aRB,tSB)
var eTB=_v()
_(aRB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
var h1B=_oz(z,12,xWB,oVB,gg)
var o2B=_gd(x[0],h1B,e_,d_)
if(o2B){
var c3B=_1z(z,11,xWB,oVB,gg) || {}
var cur_globalf=gg.f
cZB.wxXCkey=3
o2B(c3B,c3B,cZB,gg)
gg.f=cur_globalf
}
else _w(h1B,x[0],1,489)
return oXB
}
eTB.wxXCkey=2
_2z(z,10,bUB,e,s,gg,eTB,'item','index','')
_(lQB,aRB)
_(r,lQB)
oPB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/06c4.wxml'] = [$gwx43_XC_2, './asyncPackages/standardLanding/06c4.wxml'];else __wxAppCode__['asyncPackages/standardLanding/06c4.wxml'] = $gwx43_XC_2( './asyncPackages/standardLanding/06c4.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/06c4";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/06c4.js";define("asyncPackages/standardLanding/06c4.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p=require("./_api.js").qw.getApp,t=p().yx_req("./1838.js"),e=t(p().yx_req("./8e21.js")),o=require("./1e23.js"),i=require("./d61a.js");(0,t(require("./2014.js")).default)({data:{popContentStyle:""},methods:{observerDy:function(p){p.popData=(0,e.default)({ext:{picModuleType:3}},p.popData),this.popData=p.popData,this.popupIndex=p.popupIndex,this.popData&&this.popData.bgPic&&this.popData.skuBaseList?(this.setData({show:!0,popData:this.popData}),this.triggerEvent("popupAction",{type:i.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:0}}})):this.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},activeClick:function(p){var t,e,a=this,n=p.currentTarget.dataset.idx,u=void 0===n?-999:n;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){if(a.popupIndex<a.popData.maxLength)a.triggerEvent("popupAction",{type:i.PopupFlowAction.Next});else if(a.popData.jumpUrl){var p=(0,o.parseJumpUrl)(a.popData);a.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:p}})}else a.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},from:(null==(t=p.target)||null==(e=t.dataset)?void 0:e.from)||"",lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:u}}})},closePop:function(){var p=this;this.setData({show:!1},(function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}))},onSkuImgLoad:function(){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/06c4.js'});require("asyncPackages/standardLanding/06c4.js");$gwx43_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_3 || [];
function gz$gwx43_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFullReturnLotteryResult']])
Z([3,'handler'])
Z([3,'popEvent'])
Z([[7],[3,'popData']])
Z(z[0])
Z([[7],[3,'showImagePop']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[5])
Z([[7],[3,'showCommonLottery']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[10])
Z([[2,'==='],[[7],[3,'showScene']],[1,'sky-land-lottery']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[7],[3,'popShowIndex']])
Z([1,true])
Z([[7],[3,'showNewCusAndFullReturn']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[21])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_3=true;
var x=['./asyncPackages/standardLanding/0842.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_3_1()
var l5B=_v()
_(r,l5B)
if(_oz(z,0,e,s,gg)){l5B.wxVkey=1
var o0B=_mz(z,'ejdi',['bindhandler',1,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(l5B,o0B)
}
var a6B=_v()
_(r,a6B)
if(_oz(z,5,e,s,gg)){a6B.wxVkey=1
var xAC=_mz(z,'fadb',['bindhandler',6,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(a6B,xAC)
}
var t7B=_v()
_(r,t7B)
if(_oz(z,10,e,s,gg)){t7B.wxVkey=1
var oBC=_mz(z,'gefc',['bindhandler',11,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(t7B,oBC)
}
var e8B=_v()
_(r,e8B)
if(_oz(z,15,e,s,gg)){e8B.wxVkey=1
var fCC=_mz(z,'aaee',['bindhandler',16,'bindpopEvent',1,'popData',2,'popShowIndex',3,'show',4],[],e,s,gg)
_(e8B,fCC)
}
var b9B=_v()
_(r,b9B)
if(_oz(z,21,e,s,gg)){b9B.wxVkey=1
var cDC=_mz(z,'daca',['bindhandler',22,'bindpopEvent',1,'popData',2,'show',3],[],e,s,gg)
_(b9B,cDC)
}
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
a6B.wxXCkey=3
t7B.wxXCkey=1
t7B.wxXCkey=3
e8B.wxXCkey=1
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0842.wxml'] = [$gwx43_XC_3, './asyncPackages/standardLanding/0842.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0842.wxml'] = $gwx43_XC_3( './asyncPackages/standardLanding/0842.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/0842";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/0842.js";define("asyncPackages/standardLanding/0842.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./1838.js"),r=t().yx_req("./15e3.js"),o=e(require("./ec4d.js")),i=t().yx_req("./7f21.js"),a=require("./a637.js");(0,r.popContainer)({properties:{apiData:{type:Object,value:{}}},data:{showCommonLottery:!1,showFullReturnLotteryResult:!1,showImagePop:!1,showRewardPop:!1,showSkyLandLottery:!1,showSkyLandLotteryResult:!1,showNewCusAndFullReturn:!1},observers:{apiData:function(t){this.init(t)}},methods:{init:function(t){var e,o=null==t||null==(e=t.basicParams)?void 0:e.boothCode;(0,r.reportMetrics)(r.metricsTag.pop_init,{boothCode:o}),this.showPopByCode({boothCode:o,reportLx:!1,extParams:null==t?void 0:t.extParams,thePopType:"THE_POPUP_CENTER"})},popList:function(){return{7:i.FullReturnLottery,8:i.FullReturnLotteryResult,9:o.default,20:a.SkyLandLottery,30:i.NewCusAndFullReturn}},triggerLifeTime:function(t){var e=t||{},r=e.type,o=e.detail;r&&this.triggerEvent(r,o||{})}},lifetimes:{attached:function(){(0,r.reportMetrics)(r.metricsTag.con_attached),this.init(this.data.apiData)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/0842.js'});require("asyncPackages/standardLanding/0842.js");$gwx43_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_4 || [];
function gz$gwx43_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'usefullCouponList']])
Z([3,'couponId'])
Z([3,'couponSelect'])
Z([3,'margin-bottom: 18rpx;'])
Z([[9],[[10],[[7],[3,'item']]],[[8],'fresh',[1,false]]])
Z([[7],[3,'item']])
Z([[7],[3,'from']])
Z([[7],[3,'index']])
Z([1,1])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_4=true;
var x=['./asyncPackages/standardLanding/0ea1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_4_1()
var oFC=_v()
_(r,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_mz(z,'dfec',['bindcouponSelect',2,'couponStyle',1,'current',2,'data-item',3,'from',4,'index',5,'mode',6],[],lIC,oHC,gg)
_(aJC,eLC)
return aJC
}
oFC.wxXCkey=4
_2z(z,0,cGC,e,s,gg,oFC,'item','index','couponId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/0ea1.wxml'] = [$gwx43_XC_4, './asyncPackages/standardLanding/0ea1.wxml'];else __wxAppCode__['asyncPackages/standardLanding/0ea1.wxml'] = $gwx43_XC_4( './asyncPackages/standardLanding/0ea1.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/0ea1";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/0ea1.js";define("asyncPackages/standardLanding/0ea1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,o=e().yx_req("./1838.js"),u=o(e().yx_req("./8e21.js")),n=o(e().yx_req("./fb52.js")),r=require("./24f9.js");e().yx_req("./b8a1.js")(t),(0,r.defineComponent)({properties:{couponData:{type:Object,value:{}},bestCouponList:{type:Array,value:[]},otherUsefullCouponList:{type:Array,value:[]}},data:{usefullCouponList:[]},observers:{"bestCouponList, otherUsefullCouponList":function(e,t){void 0===e&&(e=[]),void 0===t&&(t=[]);var o=(this.data.couponData||{}).exclusiveExhibitionCoupons,r=[].concat((0,n.default)(e),(0,n.default)(t)),i=r.filter((function(e){return e.couponSelected})).map((function(e){return e.couponCode})),s=r.map((function(e){return(0,u.default)({},e,{isExclusive:o[e.couponCode].some((function(e){return i.includes(e)}))})}));this.setData({usefullCouponList:s})}},methods:{couponSelect:function(e){var t=e.currentTarget.dataset,o={item:t.item,type:t.type,couponSelected:e.detail.couponSelected};this.triggerEvent("couponSelect",o)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/0ea1.js'});require("asyncPackages/standardLanding/0ea1.js");$gwx43_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_5 || [];
function gz$gwx43_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'onMvReport'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'isUseGoodsCoupon']],[[7],[3,'isAvailableCouponList']]]])
Z([3,'clickCoupon'])
Z([a,[3,'coupon-item-container '],[[2,'?:'],[[7],[3,'isGetMore']],[1,'lotterCoupon'],[1,'']]])
Z([[7],[3,'couponStyle']])
Z([[2,'!'],[[7],[3,'showDetails']]])
Z([[6],[[7],[3,'current']],[3,'fresh']])
Z([a,[3,'coupon-right-top-tag '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]]],[1,'coupon-right-top-tag-mark'],[1,'']]])
Z([3,'https://p1.meituan.net/travelcube/5f6e30c9e6fd9dc981633f2a5ab741809834.png'])
Z([[9],[[8],'width',[1,'62rpx']],[[8],'height',[1,'62rpx']]])
Z([a,[3,'coupon-body '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]]],[1,'coupon-invalid-mark'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isUseGoodsCoupon']],[1,'height: 244rpx'],[[2,'?:'],[[2,'!'],[[7],[3,'isAvailableCouponList']]],[1,'height: 198rpx'],[1,'height: 176rpx']]])
Z([3,'coupon-left'])
Z([[2,'?:'],[[7],[3,'isLottery']],[1,'background: linear-gradient(130deg, #FF4B1F 8%, #FF8445 90%), rgba(255, 255, 255, 0);border-radius: 0rpx'],[1,'']])
Z([[6],[[7],[3,'current']],[3,'tagContent']])
Z([3,'coupon-name'])
Z(z[15])
Z([[9],[[8],'width',[1,'128rpx']],[[8],'height',[1,'30rpx']]])
Z([[6],[[7],[3,'current']],[3,'alienationCoupon']])
Z(z[16])
Z([3,'https://p1.meituan.net/travelcube/0458e61a53ea257652e547a848db32587355.png'])
Z([[9],[[8],'width',[1,'128rpx']],[[8],'height',[1,'30rpx']]])
Z([a,[3,'amount-info '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]]]],[1,'gray-color'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isLottery']],[1,'color: #FFFFFF;'],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'AMOUNT']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'getDecimalSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'DISCOUNT']]])
Z([[6],[[7],[3,'current']],[3,'priceLimit']])
Z([[7],[3,'isLottery']])
Z([3,'https://p1.meituan.net/travelcube/89a1944dd55e756dea4e21cbe54a8ab62800.png'])
Z([[9],[[8],'width',[1,'714rpx']],[[8],'height',[1,'198rpx']]])
Z([3,'coupon-right'])
Z([3,'coupon-info'])
Z([[2,'&&'],[[7],[3,'isUseValid']],[[2,'!'],[[7],[3,'isAvailableCouponList']]]])
Z([a,[3,'coupon-validity coupon-text-common g-font-normal g-text-5 '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'validTimeColor']],[1,1]],[[2,'&&'],[[6],[[7],[3,'current']],[3,'valid']],[[6],[[7],[3,'current']],[3,'countDownTime']]]],[1,'g-font-bold coupon-validity-red'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'valid']],[[6],[[7],[3,'current']],[3,'countDownTime']]])
Z([3,'countEnd'])
Z([3,'margin-left: 8rpx; font-weight: 700;'])
Z([[6],[[7],[3,'current']],[3,'countDownTime']])
Z([1,false])
Z([3,'coupon-list'])
Z([[6],[[7],[3,'current']],[3,'validTime']])
Z([3,'showCouponDetail'])
Z([3,'coupon-details-des coupon-text-common g-font-normal g-text-5'])
Z([[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']])
Z([[7],[3,'isUseGoodsCoupon']])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[[6],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[3,'length']]])
Z([3,'goodsIndex'])
Z([3,'goodsItem'])
Z([[6],[[7],[3,'current']],[3,'couponGoodInfoList']])
Z(z[48])
Z([[2,'<='],[[7],[3,'goodsIndex']],[1,3]])
Z([3,'clickGoods'])
Z([[6],[[7],[3,'goodsItem']],[3,'skuId']])
Z([3,'margin-right: 8rpx; border-radius: 8rpx;'])
Z([[6],[[7],[3,'goodsItem']],[3,'image']])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([a,[3,'margin-left: 8rpx; '],[[2,'?:'],[[7],[3,'showDetails']],[1,'transform: rotate(0deg);'],[1,'transform: rotate(180deg);']]])
Z([3,'https://p0.meituan.net/mpe/9b278258381186522d8994e2daaa0b0c534.png'])
Z([[9],[[8],'width',[1,'16rpx']],[[8],'height',[1,'16rpx']]])
Z(z[45])
Z([[6],[[7],[3,'current']],[3,'isExclusive']])
Z([[2,'!'],[[2,'&&'],[[2,'&&'],[[7],[3,'isAvailableCouponList']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]],[[2,'<='],[[6],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']],[3,'length']],[[7],[3,'ruleOrderItemDetailNums']]]]])
Z([a,z[58][1],z[58][2]])
Z(z[59])
Z(z[60])
Z([[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'MODE_MAP']],[3,'BUTTON']]])
Z([3,'coupon-btn-container'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isAvailableCouponList']]],[1,'height: 131rpx'],[1,'height: 109rpx']])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'btnLabel']],[[2,'||'],[[7],[3,'isUseValid']],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'NO_STOCK']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_USED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'EXPIRED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'INVALID']]]]]])
Z([[6],[[7],[3,'current']],[3,'gatherTip']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'NO_STOCK']]]])
Z([3,'icon-image'])
Z([3,'https://p0.meituan.net/travelcube/2f466a983cde524c0ba8f90506bbe4311883.png'])
Z([[9],[[8],'width',[1,'90rpx']],[[8],'height',[1,'90rpx']]])
Z([[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[1,5]]])
Z(z[73])
Z([3,'https://p0.meituan.net/mpe/4274e53ad4a1e89a097c46b2e2212bf67549.png'])
Z(z[75])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_USED']]]],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[1,2]]]])
Z(z[73])
Z([3,'https://p0.meituan.net/travelcube/dfcd85d32d18f3a730bbaffd4b2a45dd1959.png'])
Z([[9],[[8],'width',[1,'90rpx']],[[8],'height',[1,'90rpx']]])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'EXPIRED']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'INVALID']]]]],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[1,3]]]])
Z(z[73])
Z([3,'https://p0.meituan.net/travelcube/91f693120ad89ea6881e12faf9a6d4191932.png'])
Z(z[83])
Z([[2,'&&'],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'MODE_MAP']],[3,'SELECT']]],[[6],[[7],[3,'current']],[3,'valid']]])
Z([3,'coupon-select'])
Z([[7],[3,'couponDisable']])
Z([3,'coupon-select-img'])
Z([3,'https://p0.meituan.net/mpe/d312203167c463739dce0b1fc71028b1901.png'])
Z([[7],[3,'couponSelected']])
Z(z[91])
Z([3,'https://p0.meituan.net/travelcube/2e435cc43577feeaba7b9000dcd8b1a85444.png'])
Z(z[91])
Z([3,'https://p0.meituan.net/mpe/4d4518b55c79ae1f9008f2a7c16feddb1149.png'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]],[[2,'&&'],[[2,'&&'],[[7],[3,'isUseValid']],[[7],[3,'isAvailableCouponList']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'COUPONSTATUS']],[3,'VALID_NOUSE']]]]])
Z([3,'coupon-received-img'])
Z([3,'https://img.meituan.net/groceryapi/cc1f685d1da18764b7058f1e989683e18810.png'])
Z([[9],[[8],'width',[1,'81rpx']],[[8],'height',[1,'66rpx']]])
Z([[7],[3,'isGetMore']])
Z([3,'https://p0.meituan.net/travelcube/aa4fe725e345d5f5cbf32edf4805e32722988.png'])
Z([[9],[[8],'width',[1,'245rpx']],[[8],'height',[1,'572rpx']]])
Z([[2,'&&'],[[7],[3,'showDetails']],[[2,'||'],[[6],[[7],[3,'current']],[3,'ruleDetails']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]]])
Z([3,'coupon-text-common g-font-normal coupon-details g-text-5'])
Z([[2,'&&'],[[7],[3,'isAvailableCouponList']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'ruleDetails']],[[6],[[6],[[7],[3,'current']],[3,'ruleDetails']],[3,'length']]])
Z([[6],[[7],[3,'current']],[3,'ruleDetails']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'validScopeBtnLabel']])
Z([3,'openCityScopePop'])
Z([3,'rule-scope g-text-5'])
Z([3,'https://p0.meituan.net/mpe/4baa05722fd6bba2b005a921aaa569a9531.png'])
Z(z[60])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]],[[6],[[7],[3,'current']],[3,'limit']]])
Z([[2,'&&'],[[7],[3,'isUseGoodsCoupon']],[[7],[3,'isAvailableCouponList']]])
Z(z[43])
Z([3,'onButtonTap'])
Z(z[5])
Z([[7],[3,'current']])
Z(z[110])
Z([[7],[3,'isUseValid']])
Z([[7],[3,'mode']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_5=true;
var x=['./asyncPackages/standardLanding/14a3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_5_1()
var oNC=_mz(z,'gfdd',['noData',-1,'bid',0,'bindmvReport',1],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
var fQC=_mz(z,'view',['bind:tap',3,'class',1,'style',2],[],e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,6,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,7,e,s,gg)){hSC.wxVkey=1
var lWC=_mz(z,'aebi',['class',8,'src',1,'webpConf',2],[],e,s,gg)
_(hSC,lWC)
}
var aXC=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var tYC=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,15,e,s,gg)){eZC.wxVkey=1
var o4C=_mz(z,'aebi',['isBlockImg',-1,'class',16,'src',1,'webpConf',2],[],e,s,gg)
_(eZC,o4C)
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,19,e,s,gg)){b1C.wxVkey=1
var f5C=_mz(z,'aebi',['isBlockImg',-1,'class',20,'src',1,'webpConf',2],[],e,s,gg)
_(b1C,f5C)
}
var c6C=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,25,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,26,e,s,gg)){o8C.wxVkey=1
}
var c9C=_v()
_(c6C,c9C)
if(_oz(z,27,e,s,gg)){c9C.wxVkey=1
}
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
_(tYC,c6C)
var o2C=_v()
_(tYC,o2C)
if(_oz(z,28,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(tYC,x3C)
if(_oz(z,29,e,s,gg)){x3C.wxVkey=1
var o0C=_mz(z,'aebi',['src',30,'webpConf',1],[],e,s,gg)
_(x3C,o0C)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
b1C.wxXCkey=1
b1C.wxXCkey=3
o2C.wxXCkey=1
x3C.wxXCkey=1
x3C.wxXCkey=3
_(aXC,tYC)
var lAD=_n('view')
_rz(z,lAD,'class',32,e,s,gg)
var bED=_n('view')
_rz(z,bED,'class',33,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,34,e,s,gg)){oFD.wxVkey=1
var xGD=_n('view')
_rz(z,xGD,'class',35,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,36,e,s,gg)){oHD.wxVkey=1
var fID=_mz(z,'ceic',['bindcountEnd',37,'couponStyle',1,'endTime',2,'isUseEndSeconds',3,'scene',4],[],e,s,gg)
_(oHD,fID)
}
else if(_oz(z,42,e,s,gg)){oHD.wxVkey=2
}
oHD.wxXCkey=1
oHD.wxXCkey=3
_(oFD,xGD)
}
var cJD=_mz(z,'view',['catch:tap',43,'class',1,'data-ruleOrderItemDetail',2],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,46,e,s,gg)){hKD.wxVkey=1
var oLD=_v()
_(hKD,oLD)
if(_oz(z,47,e,s,gg)){oLD.wxVkey=1
var cMD=_v()
_(oLD,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_v()
_(tQD,bSD)
if(_oz(z,52,aPD,lOD,gg)){bSD.wxVkey=1
var oTD=_mz(z,'aebi',['catch:tap',53,'data-skuId',1,'externalStyle',2,'src',3,'webpConf',4],[],aPD,lOD,gg)
_(bSD,oTD)
}
bSD.wxXCkey=1
bSD.wxXCkey=3
return tQD
}
cMD.wxXCkey=4
_2z(z,50,oND,e,s,gg,cMD,'goodsItem','goodsIndex','goodsIndex')
}
var xUD=_mz(z,'aebi',['externalStyle',58,'src',1,'webpConf',2],[],e,s,gg)
_(hKD,xUD)
oLD.wxXCkey=1
oLD.wxXCkey=3
}
else{hKD.wxVkey=2
var oVD=_v()
_(hKD,oVD)
if(_oz(z,61,e,s,gg)){oVD.wxVkey=1
var cXD=_v()
_(oVD,cXD)
if(_oz(z,62,e,s,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
}
else{oVD.wxVkey=2
}
var fWD=_v()
_(hKD,fWD)
if(_oz(z,63,e,s,gg)){fWD.wxVkey=1
var hYD=_mz(z,'aebi',['externalStyle',64,'src',1,'webpConf',2],[],e,s,gg)
_(fWD,hYD)
}
oVD.wxXCkey=1
fWD.wxXCkey=1
fWD.wxXCkey=3
}
hKD.wxXCkey=1
hKD.wxXCkey=3
hKD.wxXCkey=3
_(bED,cJD)
oFD.wxXCkey=1
oFD.wxXCkey=3
_(lAD,bED)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,67,e,s,gg)){aBD.wxVkey=1
var oZD=_mz(z,'view',['class',68,'style',1],[],e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,70,e,s,gg)){c1D.wxVkey=1
var e6D=_v()
_(c1D,e6D)
if(_oz(z,71,e,s,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
}
var o2D=_v()
_(oZD,o2D)
if(_oz(z,72,e,s,gg)){o2D.wxVkey=1
var b7D=_mz(z,'aebi',['isBlockImg',-1,'class',73,'src',1,'webpConf',2],[],e,s,gg)
_(o2D,b7D)
}
var l3D=_v()
_(oZD,l3D)
if(_oz(z,76,e,s,gg)){l3D.wxVkey=1
var o8D=_mz(z,'aebi',['isBlockImg',-1,'class',77,'src',1,'webpConf',2],[],e,s,gg)
_(l3D,o8D)
}
var a4D=_v()
_(oZD,a4D)
if(_oz(z,80,e,s,gg)){a4D.wxVkey=1
var x9D=_mz(z,'aebi',['isBlockImg',-1,'class',81,'src',1,'webpConf',2],[],e,s,gg)
_(a4D,x9D)
}
var t5D=_v()
_(oZD,t5D)
if(_oz(z,84,e,s,gg)){t5D.wxVkey=1
var o0D=_mz(z,'aebi',['isBlockImg',-1,'class',85,'src',1,'webpConf',2],[],e,s,gg)
_(t5D,o0D)
}
c1D.wxXCkey=1
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
_(aBD,oZD)
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,88,e,s,gg)){tCD.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',89,e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,90,e,s,gg)){cBE.wxVkey=1
var hCE=_mz(z,'image',['class',91,'src',1],[],e,s,gg)
_(cBE,hCE)
}
else if(_oz(z,93,e,s,gg)){cBE.wxVkey=2
var oDE=_mz(z,'image',['class',94,'src',1],[],e,s,gg)
_(cBE,oDE)
}
else{cBE.wxVkey=3
var cEE=_mz(z,'image',['class',96,'src',1],[],e,s,gg)
_(cBE,cEE)
}
cBE.wxXCkey=1
cBE.wxXCkey=3
cBE.wxXCkey=3
cBE.wxXCkey=3
_(tCD,fAE)
}
var eDD=_v()
_(lAD,eDD)
if(_oz(z,98,e,s,gg)){eDD.wxVkey=1
var oFE=_mz(z,'aebi',['isBlockImg',-1,'class',99,'src',1,'webpConf',2],[],e,s,gg)
_(eDD,oFE)
}
aBD.wxXCkey=1
aBD.wxXCkey=3
tCD.wxXCkey=1
tCD.wxXCkey=3
eDD.wxXCkey=1
eDD.wxXCkey=3
_(aXC,lAD)
_(fQC,aXC)
var oTC=_v()
_(fQC,oTC)
if(_oz(z,102,e,s,gg)){oTC.wxVkey=1
var lGE=_mz(z,'aebi',['src',103,'webpConf',1],[],e,s,gg)
_(oTC,lGE)
}
var cUC=_v()
_(fQC,cUC)
if(_oz(z,105,e,s,gg)){cUC.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',106,e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,107,e,s,gg)){tIE.wxVkey=1
}
else if(_oz(z,108,e,s,gg)){tIE.wxVkey=2
var eJE=_v()
_(tIE,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_v()
_(oNE,cPE)
if(_oz(z,111,xME,oLE,gg)){cPE.wxVkey=1
var hQE=_mz(z,'view',['catch:tap',112,'class',1],[],xME,oLE,gg)
var oRE=_mz(z,'aebi',['src',114,'webpConf',1],[],xME,oLE,gg)
_(hQE,oRE)
_(cPE,hQE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
return oNE
}
eJE.wxXCkey=4
_2z(z,109,bKE,e,s,gg,eJE,'item','index','{{index}}')
}
tIE.wxXCkey=1
tIE.wxXCkey=3
_(cUC,aHE)
}
var oVC=_v()
_(fQC,oVC)
if(_oz(z,116,e,s,gg)){oVC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
hSC.wxXCkey=3
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
oVC.wxXCkey=1
_(xOC,fQC)
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,117,e,s,gg)){oPC.wxVkey=1
var cSE=_mz(z,'behg',['bind:clickDetails',118,'bind:onButtonTap',1,'couponStyle',2,'current',3,'index',4,'isUseValid',5,'mode',6],[],e,s,gg)
_(oPC,cSE)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
_(r,oNC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/14a3.wxml'] = [$gwx43_XC_5, './asyncPackages/standardLanding/14a3.wxml'];else __wxAppCode__['asyncPackages/standardLanding/14a3.wxml'] = $gwx43_XC_5( './asyncPackages/standardLanding/14a3.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/14a3";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/14a3.js";define("asyncPackages/standardLanding/14a3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,o=e().yx_req("./1838.js")(e().yx_req("./8e21.js")),n=require("./24f9.js"),a=require("./3b36.js"),u=require("./12c0.js"),i=(e().yx_req("./b8a1.js")(t),e()),r="b_youxuan_da4uu6yx_mc",s={BUTTON:0,SELECT:1};(0,n.defineComponent)({properties:{from:{type:String,value:"couponList"},isUseValid:{type:Boolean,value:!0},current:{type:Object,value:{},observer:function(e){this.data.mode===s.SELECT&&this.setData({couponSelected:e.couponSelected})}},isLottery:{type:Boolean,value:!1},couponStyle:{type:String,value:""},mode:{type:Number,value:s.BUTTON},isAvailableCouponList:{type:Boolean,value:!1},isUseGoodsCoupon:{type:Boolean,value:!1},isGetMore:{type:Boolean,value:!1},index:Number},data:{CouponStatusEnum:a.CouponStatusEnum,ReducePriceTypeEnum:a.ReducePriceTypeEnum,COUPONSTATUS:a.COUPONSTATUS,showDetails:!1,couponDisable:!1,couponSelected:!1,MODE_MAP:s,ruleOrderItemDetailNums:a.ruleOrderItemDetailNums},ready:function(){this.initData()},methods:{initData:function(){var e=this.data,t=e.mode,o=e.current;t===s.SELECT&&this.setData({couponSelected:o.couponSelected})},toggleCouponSelect:function(){var e=this.data,t=e.from,n=e.current,a=e.index,r=e.couponSelected;this.triggerEvent("couponSelect",{couponSelected:!r}),"couponCenter"!==this.data.from&&i.$lxLog.mc("b_youxuan_6tdx2vh3_mc",(0,o.default)({},(0,u.getNewCouponLxParams)(t,n,a),{click_type:r?"取消":"选中",coupon_get_status:"成功"}))},showCouponDetail:function(e){var t=this.data,o=t.from,n=t.current,r=t.index,s=t.isAvailableCouponList,c=e.currentTarget.dataset.ruleorderitemdetail;if(!(s&&c&&c.length<=a.ruleOrderItemDetailNums)){var p=!this.data.showDetails;this.setData({showDetails:p}),this.triggerEvent("clickDetails"),"couponCenter"!==this.data.from&&i.$lxLog.mc("b_youxuan_fu0i5ome_mc",(0,u.getNewCouponLxParams)(o,n,r))}},onCouponTap:function(){var e=this.data,t=e.current,o=e.index;this.triggerEvent("goToUse",{current:t,index:o})},clickCoupon:function(){this.data.mode===s.SELECT&&this.toggleCouponSelect()},clickGoods:function(e){var t=e.currentTarget.dataset.skuid;i.$router.goto("igrocery://www.grocery.com/detail",{originalPoiId:i.$poi.getPoiId(),poiIdStr_originalPoiId:i.$poiIdStr,skuId:t})},onButtonTap:function(){var e=this.data,t=e.current,n=e.from,s=e.index;(t.couponStatus?t.couponStatus===a.CouponStatusEnum.HAS_ASSIGNED:t.status===a.COUPONSTATUS.VALID_NOUSE)&&(this.onCouponTap(),i.$lxLog.mc(r,(0,o.default)({},(0,u.getNewCouponLxParams)(n,t,s),{coupon_get_status:"成功"}))),(t.couponStatus?t.couponStatus===a.CouponStatusEnum.CAN_ASSIGN:t.status===a.COUPONSTATUS.REC_COUPON)&&this.triggerEvent("receiveCoupon",{current:t,index:s,bid:r,lxParams:(0,u.getNewCouponLxParams)(n,t,s)})},countEnd:function(){this.triggerEvent("countEnd")},openCityScopePop:function(){var e=this.data.current.ruleDetails.find((function(e){return e.validScopeDetailText}));this.triggerEvent("openCityScopePop",{validScopeDetailText:(null==e?void 0:e.validScopeDetailText)||""})},onMvReport:function(e){if("couponCenter"!==this.data.from){var t=this.data,o=t.current,n=t.index,a=t.from;i.$lxLog.mv("b_youxuan_qfybde31_mv",(0,u.getNewCouponLxParams)(a,o,n))}}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/14a3.js'});require("asyncPackages/standardLanding/14a3.js");$gwx43_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_6 || [];
function gz$gwx43_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'touchMove'])
Z([3,'source-layer-box'])
Z([a,[3,'margin-top: '],[[2,'+'],[[12],[[6],[[7],[3,'mtools']],[3,'getTopOrBottomHeight']],[[5],[[5],[[5],[[5],[[5],[[5],[[6],[[7],[3,'layerInfo']],[3,'direction']]],[[7],[3,'hasTabBar']]],[[7],[3,'isWXMT']]],[[7],[3,'navHeight']]],[[7],[3,'bottomSafeAreaHeight']]],[[7],[3,'sourcePositionConfig']]]],[1,'rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_6=true;
var x=['./asyncPackages/standardLanding/1d18.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_6_1()
var lUE=_mz(z,'view',['bind:touchend',0,'bind:touchstart',1,'catch:touchmove',1,'class',2,'style',3],[],e,s,gg)
var aVE=_n('slot')
_(lUE,aVE)
_(r,lUE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/1d18.wxml'] = [$gwx43_XC_6, './asyncPackages/standardLanding/1d18.wxml'];else __wxAppCode__['asyncPackages/standardLanding/1d18.wxml'] = $gwx43_XC_6( './asyncPackages/standardLanding/1d18.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/1d18";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/1d18.js";define("asyncPackages/standardLanding/1d18.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./7ad3.js"),s=e().yx_req("./1838.js"),a=s(e().yx_req("./9af8.js")),r=require("./24f9.js"),n=e().yx_req("./b1d6.js");e().yx_req("./4958.js");var o,c,h=s(e().yx_req("./b232.js")),u=e().yx_req("./2ed2.js"),f=e().yx_req("./76a9.js");e().yx_req("./b8a1.js")(t),(c=o||(o={})).TOP="top",c.BOTTOM="bottom";var v,d={direction:o.TOP};(0,r.defineComponent)({properties:{disappearTime:{type:Number,value:10},sourcePositionConfig:{type:Object,value:{top:0,bottom:18}}},data:{layerInfo:d,hasTabBar:!1,isWXMT:!0,navHeight:(v=f.getMenuButtonBoundingClientRect(),(0,n.convertPxToRpx)(v.height+v.top)),layerShow:!1,animationStart:!1,bottomSafeAreaHeight:function(){var e=0;try{var t,i=h.default.$systemInfo.systemInfo;e=(0,n.convertPxToRpx)(i.screenHeight-(null==i||null==(t=i.safeArea)?void 0:t.bottom))}catch(e){u.log.error("get safe area failed")}return e}()},pageLifetimes:{hide:function(){this.clearHideTimer(),this.closeLayer()}},lifetimes:{attached:function(){this.layerInit()},detached:function(){this.clearHideTimer(),this.closeLayer()}},methods:{clearHideTimer:function(){this.hideTimer&&(clearTimeout(this.hideTimer),this.hideTimer=null)},touchStart:function(e){this.startPos=e.touches[0].pageY||0,this.startTime=Date.now()},touchMove:function(e){var t=this.data.layerInfo.direction||o.TOP,i=e.touches[0].pageY||0;(t===o.TOP?i>this.startPos:i<this.startPos)&&(this.startPos=0,this.startTime=0)},touchEnd:function(e){var t=this.data.layerInfo.direction||o.TOP,i=e.changedTouches[0].pageY||0,s=t===o.TOP?this.startPos-i:i-this.startPos,a=Date.now()-this.startTime;s>10&&a<400&&this.closeLayer()},closeLayer:function(){var e=this;this.loadPassiveConfig(),this.setData({layerShow:!1},(function(){setTimeout((function(){e.triggerEvent("closeLayer")}),300)}))},setHideTimer:function(e){var t=this;this.clearHideTimer(),this.hideTimer=setTimeout((function(){t.closeLayer()}),1e3*e)},layerInit:function(){var e=this.data.disappearTime;this.setHideTimer(e),this.setData({layerShow:!0,animationStart:!0})},savePassiveConfig:function(){var e=this;return"function"!=typeof this.getPassiveEvent?Promise.resolve():new Promise((function(t){e.getPassiveEvent((function(i){e.passiveConfig=i,t()}))}))},disablePassiveConfig:function(){var e=this;return(0,a.default)(i.mark((function t(){return i.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("function"==typeof e.setPassiveEvent){t.next=2;break}return t.abrupt("return");case 2:if(e.passiveConfig){t.next=5;break}return t.next=5,e.savePassiveConfig();case 5:e.setPassiveEvent({touchstart:!1,touchmove:!1,scroll:!1});case 6:case"end":return t.stop()}}),t)})))()},loadPassiveConfig:function(){var e=this.passiveConfig;"function"==typeof this.setPassiveEvent&&e&&this.setPassiveEvent(e)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/1d18.js'});require("asyncPackages/standardLanding/1d18.js");$gwx43_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_7 || [];
function gz$gwx43_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-container'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'quanyi']]])
Z([[9],[[8],'width',[1,'546rpx']],[[8],'height',[1,'74rpx']]])
Z([3,'takeCoupon'])
Z([3,'top-content'])
Z([[2,'?:'],[[7],[3,'isShowTwoCoupon']],[[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'bgshang2']]],[[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'bgshang1']]]])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'213rpx']]])
Z([[7],[3,'isShowTwoCoupon']])
Z([3,'cover center'])
Z([3,'badge-1'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'badge1']]])
Z([[9],[[8],'width',[1,'151rpx']],[[8],'height',[1,'30rpx']]])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'suo']]])
Z([3,'margin: 0 7rpx 0 10rpx'])
Z([[9],[[8],'width',[1,'20rpx']],[[8],'height',[1,'20rpx']]])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'weixin_icon']]])
Z([3,'margin: 2rpx 6rpx 0 0;'])
Z([[9],[[8],'width',[1,'26rpx']],[[8],'height',[1,'26rpx']]])
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'activityType']],[1,2]])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z([3,'bottom-content'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'bgxia']]])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'440rpx']]])
Z([3,'cover'])
Z(z[17])
Z([3,'sku-container center'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'gifPicUrl']],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']]],[1,'https://p0.meituan.net/mpe/789504cc7c28ae2ecd4151a6c557ca341958.png']])
Z([[9],[[8],'width',[1,'162rpx']],[[8],'height',[1,'162rpx']]])
Z(z[17])
Z([3,'pop-btn center'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'lijiqianggou']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_7=true;
var x=['./asyncPackages/standardLanding/20cf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_7_1()
var eXE=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var bYE=_n('view')
_rz(z,bYE,'class',14,e,s,gg)
var oZE=_mz(z,'aebi',['src',15,'webpConf',1],[],e,s,gg)
_(bYE,oZE)
var x1E=_mz(z,'view',['bind:tap',17,'class',1],[],e,s,gg)
var f3E=_mz(z,'aebi',['src',19,'webpConf',1],[],e,s,gg)
_(x1E,f3E)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,21,e,s,gg)){o2E.wxVkey=1
var c4E=_n('view')
_rz(z,c4E,'class',22,e,s,gg)
var h5E=_n('view')
_rz(z,h5E,'class',23,e,s,gg)
var o6E=_mz(z,'aebi',['src',24,'webpConf',1],[],e,s,gg)
_(h5E,o6E)
var c7E=_mz(z,'aebi',['src',26,'style',1,'webpConf',2],[],e,s,gg)
_(h5E,c7E)
_(c4E,h5E)
var o8E=_mz(z,'aebi',['src',29,'style',1,'webpConf',2],[],e,s,gg)
_(c4E,o8E)
_(o2E,c4E)
}
else{o2E.wxVkey=2
var l9E=_v()
_(o2E,l9E)
if(_oz(z,32,e,s,gg)){l9E.wxVkey=1
var a0E=_n('view')
_rz(z,a0E,'class',33,e,s,gg)
var tAF=_mz(z,'aebi',['src',34,'webpConf',1],[],e,s,gg)
_(a0E,tAF)
var eBF=_mz(z,'aebi',['src',36,'style',1,'webpConf',2],[],e,s,gg)
_(a0E,eBF)
_(l9E,a0E)
}
l9E.wxXCkey=1
l9E.wxXCkey=3
}
o2E.wxXCkey=1
o2E.wxXCkey=3
o2E.wxXCkey=3
_(bYE,x1E)
var bCF=_n('view')
_rz(z,bCF,'class',39,e,s,gg)
var oDF=_mz(z,'aebi',['src',40,'webpConf',1],[],e,s,gg)
_(bCF,oDF)
var xEF=_n('view')
_rz(z,xEF,'class',42,e,s,gg)
var oFF=_mz(z,'view',['bind:tap',43,'class',1],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
var cHF=function(oJF,hIF,cKF,gg){
var lMF=_v()
_(cKF,lMF)
if(_oz(z,46,oJF,hIF,gg)){lMF.wxVkey=1
var aNF=_mz(z,'aebi',['src',47,'webpConf',1],[],oJF,hIF,gg)
_(lMF,aNF)
}
lMF.wxXCkey=1
lMF.wxXCkey=3
return cKF
}
fGF.wxXCkey=4
_2z(z,45,cHF,e,s,gg,fGF,'item','index','')
_(xEF,oFF)
var tOF=_mz(z,'view',['bind:tap',49,'class',1],[],e,s,gg)
var ePF=_mz(z,'aebi',['src',51,'webpConf',1],[],e,s,gg)
_(tOF,ePF)
_(xEF,tOF)
_(bCF,xEF)
_(bYE,bCF)
_(eXE,bYE)
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/20cf.wxml'] = [$gwx43_XC_7, './asyncPackages/standardLanding/20cf.wxml'];else __wxAppCode__['asyncPackages/standardLanding/20cf.wxml'] = $gwx43_XC_7( './asyncPackages/standardLanding/20cf.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/20cf";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/20cf.js";define("asyncPackages/standardLanding/20cf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),r=e().yx_req("./1838.js"),o=r(e().yx_req("./9af8.js")),n=require("./35aa.js"),i=require("./d61a.js"),a=require("./2774.js");(0,r(require("./2014.js")).default)({data:{rewardNowTime:Date.now()},methods:{observerDy:function(e){var t=e.popData,r=t.activityType,o=t.coupon,n=t.couponList,i=void 0===n?[]:n,u=t.allReturnCoupon,p=2==+t.activityType&&(203==+u.rewardType||204==+u.rewardType);if((0,a.gbcShowLxData)(this,e),1===r){var s=i[0]||o;this.setData({show:!0,coupon:s,isShowTwoCoupon:p}),this.startRewardCountTime(s)}else this.setData({show:!0,allReturnCoupon:u,isShowTwoCoupon:p})},startRewardCountTime:function(e){var t=this,r=(new Date).getTime(),o=e.expireTime;o&&(this.rewardCountTimeInterval||(this.rewardCountTimeInterval=setInterval((function(){o>=(r=1e3*(r/1e3+1))?t.setData({rewardNowTime:r}):(clearInterval(t.rewardCountTimeInterval),t.rewardCountTimeInterval=null)}),1e3)))},takeCoupon:function(){var r=this;return(0,o.default)(t.mark((function a(){return t.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){var a=(0,o.default)(t.mark((function o(){var a,u;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,n.offCoupon)({poiId:null==(a=e())?void 0:a.$poi.getPoiId(),poiIdStr:null==(u=e())?void 0:u.$poi.getPoiIdStr()});case 3:t.next=8;break;case 5:t.prev=5,t.t0=t.catch(0);case 8:return t.prev=8,r.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:"igrocery://www.grocery.com/centBuy"}}),t.finish(8);case 11:case"end":return t.stop()}}),o,null,[[0,5,8,11]])})));return function(){return a.apply(this,arguments)}}()}});case 1:case"end":return a.stop()}}),a)})))()},popFinish:function(){var e=this;this.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){e.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/20cf.js'});require("asyncPackages/standardLanding/20cf.js");$gwx43_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_8 || [];
function gz$gwx43_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'pop-container'])
Z([3,'animate-container'])
Z([[2,'?:'],[[7],[3,'isShowCoupon']],[1,'opacity: 0'],[1,'opacity: 1']])
Z([3,'onGifLoad'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'ani_gift']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'360rpx']],[[8],'height',[1,'532rpx']]])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'ani_title']]])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'140rpx']]])
Z([3,'coupon-all'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isShowCoupon']]],[1,'transform: scale(0);'],[1,'transform: scale(1);']])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[1,'quanbg']]])
Z([[9],[[8],'width',[1,'100%']],[[8],'height',[1,'100%']]])
Z([3,'pop-content cover'])
Z([3,'limit center'])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'rewardType']],[1,1]])
Z(z[19])
Z([[6],[[7],[3,'decimals']],[3,'length']])
Z([3,'takeCoupon'])
Z([3,'pop-btn center'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'lijilingqu']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'480rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_8=true;
var x=['./asyncPackages/standardLanding/2635.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_8_1()
var oRF=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',5,e,s,gg)
var oTF=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var fUF=_mz(z,'aebi',['bindload',8,'src',1,'webpConf',2],[],e,s,gg)
_(oTF,fUF)
var cVF=_mz(z,'aebi',['src',11,'webpConf',1],[],e,s,gg)
_(oTF,cVF)
_(xSF,oTF)
var hWF=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oXF=_mz(z,'aebi',['src',15,'webpConf',1],[],e,s,gg)
_(hWF,oXF)
var cYF=_n('view')
_rz(z,cYF,'class',17,e,s,gg)
var l1F=_n('view')
_rz(z,l1F,'class',18,e,s,gg)
var a2F=_v()
_(l1F,a2F)
if(_oz(z,19,e,s,gg)){a2F.wxVkey=1
var t3F=_v()
_(a2F,t3F)
if(_oz(z,20,e,s,gg)){t3F.wxVkey=1
}
t3F.wxXCkey=1
}
else{a2F.wxVkey=2
}
a2F.wxXCkey=1
_(cYF,l1F)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,21,e,s,gg)){oZF.wxVkey=1
}
var e4F=_mz(z,'view',['bind:tap',22,'class',1],[],e,s,gg)
var b5F=_mz(z,'aebi',['src',24,'webpConf',1],[],e,s,gg)
_(e4F,b5F)
_(cYF,e4F)
oZF.wxXCkey=1
_(hWF,cYF)
_(xSF,hWF)
_(oRF,xSF)
_(r,oRF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2635.wxml'] = [$gwx43_XC_8, './asyncPackages/standardLanding/2635.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2635.wxml'] = $gwx43_XC_8( './asyncPackages/standardLanding/2635.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/2635";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/2635.js";define("asyncPackages/standardLanding/2635.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./7ad3.js"),o=t().yx_req("./1838.js"),i=o(t().yx_req("./9af8.js")),n=o(t().yx_req("./5e9d.js")),r=require("./35aa.js"),s=require("./d61a.js"),a=require("./2774.js");(0,o(require("./2014.js")).default)({data:{rewardNowTime:Date.now(),isShowCoupon:!1,dataReady:!1,integers:[],decimals:[],showCountDown:!1},methods:{observerDy:function(t){var e=t.popData,o=e.couponList,i=void 0===o?[]:o,r=e.lastSeconds,s=void 0===r?0:r;if(!i.length)return this.popFinish();var p=i[0];(0,a.gbcShowLxData)(this,t);var u=2===p.reduceType?p.discountRate:null==p?void 0:p.price;if(u){for(var c=(u=""+u).split("."),d=(0,n.default)(c,2),h=d[0],v=d[1],l=void 0===v?0:v,w=[],f=[],g=h-3;g<=h;g++)g<0?w.push(g+9):w.push(g);if(0!==Number(l))for(var y=l-3;y<=l;y++)y<0?f.push(y+9):f.push(y);this.setData({integers:w,decimals:f,show:!0,popData:{coupon:p},lastSeconds:s})}},takeCoupon:function(){var o,n=this;this.setData({showCountDown:!1}),this.triggerEvent("popupAction",{type:s.PopupFlowAction.ActiveClick,ext:{action:(o=(0,i.default)(e.mark((function o(){var i,a;return e.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,(0,r.offCoupon)({poiId:null==(i=t())?void 0:i.$poi.getPoiId(),poiIdStr:null==(a=t())?void 0:a.$poi.getPoiIdStr()});case 3:e.next=8;break;case 5:e.prev=5,e.t0=e.catch(0);case 8:return e.prev=8,n.triggerEvent("popupAction",{type:s.PopupFlowAction.Jump,ext:{url:"igrocery://www.grocery.com/centBuy"}}),e.finish(8);case 11:case"end":return e.stop()}}),o,null,[[0,5,8,11]])}))),function(){return o.apply(this,arguments)})}})},onGifLoad:function(){var t=this;setTimeout((function(){t.setData({isShowCoupon:!0,dataReady:!0})}),300),setTimeout((function(){t.setData({showCountDown:!0})}),1300)},popFinish:function(){var t=this;this.triggerEvent("popupAction",{type:s.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:s.PopupFlowAction.Finish})}}}),this.setData({showCountDown:!1})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/2635.js'});require("asyncPackages/standardLanding/2635.js");$gwx43_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_9 || [];
function gz$gwx43_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'922rpx']]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_9=true;
var x=['./asyncPackages/standardLanding/29c5.wxml','./d3a8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_9_1()
var x7F=e_[x[0]].i
_ai(x7F,x[1],e_,x[0],1,1)
var o8F=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var f9F=_n('view')
_rz(z,f9F,'class',5,e,s,gg)
var c0F=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(f9F,c0F)
var hAG=_v()
_(f9F,hAG)
var oBG=function(oDG,cCG,lEG,gg){
var tGG=_v()
_(lEG,tGG)
var eHG=_oz(z,12,oDG,cCG,gg)
var bIG=_gd(x[0],eHG,e_,d_)
if(bIG){
var oJG=_1z(z,11,oDG,cCG,gg) || {}
var cur_globalf=gg.f
tGG.wxXCkey=3
bIG(oJG,oJG,tGG,gg)
gg.f=cur_globalf
}
else _w(eHG,x[0],1,488)
return lEG
}
hAG.wxXCkey=2
_2z(z,10,oBG,e,s,gg,hAG,'item','index','')
_(o8F,f9F)
_(r,o8F)
x7F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/29c5.wxml'] = [$gwx43_XC_9, './asyncPackages/standardLanding/29c5.wxml'];else __wxAppCode__['asyncPackages/standardLanding/29c5.wxml'] = $gwx43_XC_9( './asyncPackages/standardLanding/29c5.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/29c5";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/29c5.js";define("asyncPackages/standardLanding/29c5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p=require("./_api.js").qw.getApp,t=p().yx_req("./1838.js"),e=t(p().yx_req("./8e21.js")),o=require("./1e23.js"),i=require("./d61a.js");(0,t(require("./2014.js")).default)({data:{popContentStyle:""},methods:{observerDy:function(p){p.popData=(0,e.default)({ext:{picModuleType:5}},p.popData),this.popData=p.popData,this.popupIndex=p.popupIndex,this.popData&&this.popData.bgPic&&this.popData.skuBaseList?(this.setData({show:!0,popData:this.popData}),this.triggerEvent("popupAction",{type:i.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:0}}})):this.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},activeClick:function(p){var t,e,a=this,n=p.currentTarget.dataset.idx,u=void 0===n?-999:n;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){if(a.popupIndex<a.popData.maxLength)a.triggerEvent("popupAction",{type:i.PopupFlowAction.Next});else if(a.popData.jumpUrl){var p=(0,o.parseJumpUrl)(a.popData);a.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:p}})}else a.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},from:(null==(t=p.target)||null==(e=t.dataset)?void 0:e.from)||"",lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:u}}})},closePop:function(){var p=this;this.setData({show:!1},(function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}))},onSkuImgLoad:function(){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/29c5.js'});require("asyncPackages/standardLanding/29c5.js");$gwx43_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_10 || [];
function gz$gwx43_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calCloseBtnStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([[7],[3,'containerStyle']])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calBasePop']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z(z[4])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[12],[[6],[[7],[3,'tool']],[3,'calBGImgType']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']],[[6],[[7],[3,'popType']],[3,'ANIMATION']]])
Z([3,'activeClick'])
Z([3,'middle'])
Z([[12],[[6],[[7],[3,'tool']],[3,'calPopContentStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[9],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]]],[[8],'itemStyle',[[12],[[6],[[7],[3,'tool']],[3,'calNewItemStyle']],[[5],[[5],[[5],[[5],[[7],[3,'current']]],[[6],[[7],[3,'popData']],[3,'skuBaseList']]],[[7],[3,'index']]],[[7],[3,'scroll2Left']]]]]],[[8],'index',[[7],[3,'index']]]],[[8],'sku',[[7],[3,'item']]]]])
Z([3,'skuCard'])
Z(z[12])
Z([3,'static-conatiner'])
Z(z[14])
Z(z[15])
Z(z[16])
Z([[10],[[9],[[9],[[9],[[8],'isRow',[[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']],[1,1]]],[[8],'sku',[[7],[3,'item']]]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]]]]])
Z(z[18])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_10=true;
var x=['./asyncPackages/standardLanding/2bb2.wxml','./6497.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_10_1()
var oLG=e_[x[0]].i
_ai(oLG,x[1],e_,x[0],1,1)
var fMG=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'containerStyle',1,'show',2,'showCloseButton',3,'type',4],[],e,s,gg)
var cNG=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var oPG=_mz(z,'aebi',['isBlockImg',8,'src',1,'webpConf',2],[],e,s,gg)
_(cNG,oPG)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,11,e,s,gg)){hOG.wxVkey=1
var cQG=_mz(z,'view',['bindtap',12,'class',1,'style',2],[],e,s,gg)
var oRG=_v()
_(cQG,oRG)
var lSG=function(tUG,aTG,eVG,gg){
var oXG=_v()
_(eVG,oXG)
var xYG=_oz(z,18,tUG,aTG,gg)
var oZG=_gd(x[0],xYG,e_,d_)
if(oZG){
var f1G=_1z(z,17,tUG,aTG,gg) || {}
var cur_globalf=gg.f
oXG.wxXCkey=3
oZG(f1G,f1G,oXG,gg)
gg.f=cur_globalf
}
else _w(xYG,x[0],1,820)
return eVG
}
oRG.wxXCkey=2
_2z(z,16,lSG,e,s,gg,oRG,'item','index','')
_(hOG,cQG)
}
else{hOG.wxVkey=2
var c2G=_mz(z,'view',['bindtap',19,'class',1,'style',2],[],e,s,gg)
var h3G=_v()
_(c2G,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var e0G=_v()
_(l7G,e0G)
var bAH=_oz(z,25,o6G,c5G,gg)
var oBH=_gd(x[0],bAH,e_,d_)
if(oBH){
var xCH=_1z(z,24,o6G,c5G,gg) || {}
var cur_globalf=gg.f
e0G.wxXCkey=3
oBH(xCH,xCH,e0G,gg)
gg.f=cur_globalf
}
else _w(bAH,x[0],1,1230)
var t9G=_v()
_(l7G,t9G)
if(_oz(z,26,o6G,c5G,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
return l7G
}
h3G.wxXCkey=2
_2z(z,23,o4G,e,s,gg,h3G,'item','index','')
_(hOG,c2G)
}
hOG.wxXCkey=1
_(fMG,cNG)
_(r,fMG)
oLG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2bb2.wxml'] = [$gwx43_XC_10, './asyncPackages/standardLanding/2bb2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2bb2.wxml'] = $gwx43_XC_10( './asyncPackages/standardLanding/2bb2.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/2bb2";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/2bb2.js";define("asyncPackages/standardLanding/2bb2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./7ad3.js"),i=t().yx_req("./1838.js"),o=i(t().yx_req("./9af8.js")),a=require("./de26.js"),n=require("./d61a.js"),p=require("./2774.js");(0,i(require("./2014.js")).default)({data:{popContentStyle:"",touchStartX:0,current:0,scroll2Left:!0,autoPlaySpeed:2e3,popType:a.popType},pageLifetimes:{show:function(){this.reactiveteTimer()},hide:function(){this.stopTimer()}},lifetimes:{detached:function(){clearInterval(this.autoTimer),this.stopTimer()}},methods:{observerDy:function(i){var u,r,l,s,c,d=this,h=i.popData;if(h&&h.ext&&h.jumpUrl&&h.bgPic&&h.skuBaseList&&null!=h&&null!=(u=h.ext)&&u.picModuleType){(0,p.gbcShowLxData)(this,i),h.ext.picModuleType=+h.ext.picModuleType,this.setData({show:!0,popData:h}),null==(r=t())||null==(l=r.$lxLog)||l.mv("b_youxuan_ml42799i_mv",{toast_type:(null==h||null==(s=h.ext)?void 0:s.picModuleType)||"",button_name:(null==h?void 0:h.materialButton)||"",sub_title:(null==h?void 0:h.materialSubTitle)||"",module_title:(null==h?void 0:h.materialMainTitle)||""});var v,m=+(null==h||null==(c=h.ext)?void 0:c.speed)||2,y=((null==h?void 0:h.ext)||{}).picModuleType,T=void 0===y?"":y;if(this.picModuleType=T,this.popData=h,!this.playIteration&&m&&T&&T===a.popType.ANIMATION){this.speed=1e3*m,this.playIteration=0;var f=(v=(0,o.default)(e.mark((function t(){return e.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return d.playIteration+=1,!d.autoTimer&&d.autoPlay(d.speed,h.skuBaseList.length),t.next=5,new Promise((function(){return setTimeout((function(){}),50)}));case 5:case"end":return t.stop()}}),t)}))),function(){return v.apply(this,arguments)});this.autoTimer||this.hasTimer||0!==this.playIteration||f()}}else this.triggerEvent("popupAction",{type:n.PopupFlowAction.Finish})},activeClick:function(e){var i=this;this.stopTimer(),this.triggerEvent("popupAction",{type:n.PopupFlowAction.ActiveClick,ext:{action:function(){var o=e.currentTarget.dataset.idx,a=void 0===o?-999:o;if(i.popData.jumpUrl){var p,u,r,l,s,c,d;null==(p=t())||null==(u=p.$lxLog)||u.mc("b_youxuan_ad3xe60i_mc",{index_id:a,toast_type:(null==(r=i.popData)||null==(l=r.ext)?void 0:l.picModuleType)||"",button_name:(null==(s=i.popData)?void 0:s.materialButton)||"",sub_title:(null==(c=i.popData)?void 0:c.materialSubTitle)||"",module_title:(null==(d=i.popData)?void 0:d.materialMainTitle)||""});var h=function(t){var e=t.skuBaseList.map((function(t){return{type:null==t?void 0:t.type,id:t.skuId}})),i="skuListV1="+encodeURIComponent(JSON.stringify(e)),o=t.jumpUrl;if(o)return o+"&"+i}(i.popData);i.triggerEvent("popupAction",{type:n.PopupFlowAction.Jump,ext:{url:h}})}else i.triggerEvent("popupAction",{type:n.PopupFlowAction.Finish})}}})},closePop:function(){var t=this;this.stopTimer(),this.setData({show:!1},(function(){t.triggerEvent("popupAction",{type:n.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:n.PopupFlowAction.Finish})}}})}))},autoPlay:function(t,e,i){var o=this;void 0===i&&(i=!0),this.hasTimer=!0,t&&(this.playIteration+=1,this.autoTimer=setInterval((function(){var t=i?1:-1,a=(o.data.current+t)%e;o.setData({current:a})}),t))},stopTimer:function(){clearInterval(this.autoTimer),this.autoTimer=void 0,this.reactive=!0,this.hasTimer=!1,this.playIteration=0},reactiveteTimer:function(t){var e=this;void 0===t&&(t=!0),setTimeout((function(){if(e.reactive&&0===e.playIteration&&e.speed&&e.picModuleType&&e.picModuleType===a.popType.ANIMATION){e.reactive=!1;var i=t?1:-1,o=(e.data.current+i)%e.popData.skuBaseList.length;e.setData({current:o}),!e.autoTimer&&e.autoPlay(e.speed,e.popData.skuBaseList.length,e.data.scroll2Left)}}),100)},onSkuImgLoad:function(){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/2bb2.js'});require("asyncPackages/standardLanding/2bb2.js");$gwx43_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_11 || [];
function gz$gwx43_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowPlaceholder']])
Z([a,[3,'placeholder-img-container '],[[2,'?:'],[[7],[3,'isWithEmptyBoder']],[1,'border'],[1,'']],[3,' custom-class']])
Z([a,[[7],[3,'styleStr']],[3,';'],[[7],[3,'externalStyle']],[3,';background-color:'],[[7],[3,'pbgColor']],[3,'; width:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'width']],[1,'50rpx']]],[3,'; height: '],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'height']],[1,'50rpx']]]])
Z([[2,'&&'],[[12],[[6],[[7],[3,'tools']],[3,'getPlaceHolderSize']],[[5],[[7],[3,'webpConf']]]],[[2,'!'],[[7],[3,'customPlaceholder']]]])
Z([[7],[3,'customPlaceholder']])
Z([3,'webpLoadError'])
Z([3,'webpLoadSuccess'])
Z([3,'coustom-placeholder-img'])
Z([[7],[3,'src']])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'customPlaceholder']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[1,'']]],[3,'url']])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z(z[9])
Z([a,[[2,'?:'],[[7],[3,'isBlockImg']],[1,'display: block;'],[1,'']],[3,'width:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[6],[[7],[3,'webpConf']],[3,'width']]],[3,';height:'],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isAuto']],[1,'100%'],[[6],[[7],[3,'webpConf']],[3,'height']]]])
Z([[2,'&&'],[[7],[3,'iOS15WebpAttr']],[[12],[[6],[[7],[3,'tools']],[3,'openWebpAttr']],[[5],[[5],[[7],[3,'customPlaceholder']]],[[7],[3,'useWebpUrl']]]]])
Z([[2,'||'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[[2,'==='],[[7],[3,'state']],[1,2]]])
Z(z[5])
Z(z[6])
Z([a,[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isWithBackground']],[1,'img-yx'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[1,'progressive-img'],[1,'']],[3,' '],z[1][2],[3,' custom-class '],[[2,'?:'],[[2,'==='],[[7],[3,'imgDegradeMode']],[1,'degrade']],[1,'img-degrade'],[1,'']],[3,' low-quality']])
Z(z[8])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[1,'']]],[3,'progressiveUrl']])
Z(z[10])
Z(z[11])
Z(z[20])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[13][1],z[13][2],z[13][3],z[13][4],z[13][5],z[2][2]])
Z([[2,'&&'],[[7],[3,'iOS15WebpAttr']],[[12],[[6],[[7],[3,'tools']],[3,'openWebpAttr']],[[5],[[5],[[7],[3,'src']]],[[7],[3,'useWebpUrl']]]]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'state']],[1,1]],[[2,'!'],[[12],[[6],[[7],[3,'tools']],[3,'isML']],[[5],[[7],[3,'webpConf']]]]]],[[7],[3,'unblurPre']]])
Z(z[5])
Z(z[6])
Z([a,z[18][1],z[18][2],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'webpConf']],[3,'isProgressive']],[[7],[3,'unblurPre']]],[1,'real-img-with-progressive'],[1,'']],z[18][2],z[1][2],z[18][6],z[18][7],z[18][8]])
Z([[7],[3,'imgDegradeMode']])
Z(z[8])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[1,false]],[[7],[3,'imgDegradeMode']]]],[3,'url']])
Z(z[10])
Z(z[11])
Z(z[32])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[13][1],z[13][2],z[13][3],z[13][4],z[13][5],z[2][2]])
Z(z[25])
Z([[7],[3,'imgUpgrade']])
Z(z[5])
Z([[6],[[7],[3,'tools']],[3,'webpLoadSuccessForOriginQuality']])
Z([a,z[18][1],z[18][2],z[18][3],z[18][2],z[1][2],z[18][6],z[18][7],[3,' origin-quality']])
Z(z[30])
Z(z[8])
Z([[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[[7],[3,'imgUpgrade']]],[1,'']]],[3,'url']])
Z(z[10])
Z(z[11])
Z([[2,'?:'],[[7],[3,'imgUpgrade']],[[6],[[12],[[6],[[7],[3,'tools']],[3,'transformSrc']],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'src']]],[[7],[3,'webpConf']]],[[7],[3,'useWebpUrl']]],[[7],[3,'deviceW']]],[[7],[3,'deviceGrading']]],[[7],[3,'imgUpgrade']]],[1,'']]],[3,'url']],[1,'']])
Z([a,z[2][1],z[2][2],z[2][3],z[2][2],z[13][1],z[13][2],z[13][3],z[13][4],z[13][5],z[2][2]])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_11=true;
var x=['./asyncPackages/standardLanding/2d7d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_11_1()
var fEH=_v()
_(r,fEH)
if(_oz(z,0,e,s,gg)){fEH.wxVkey=1
var cFH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,3,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(cFH,oHH)
if(_oz(z,4,e,s,gg)){oHH.wxVkey=1
var cIH=_mz(z,'image',['binderror',5,'bindload',1,'class',2,'data-new-src',3,'data-src',4,'lazyLoad',5,'mode',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(oHH,cIH)
}
hGH.wxXCkey=1
oHH.wxXCkey=1
oHH.wxXCkey=3
_(fEH,cFH)
}
else{fEH.wxVkey=2
var oJH=_v()
_(fEH,oJH)
if(_oz(z,15,e,s,gg)){oJH.wxVkey=1
var tMH=_mz(z,'image',['binderror',16,'bindload',1,'class',2,'data-new-src',3,'data-src',4,'lazyLoad',5,'mode',6,'src',7,'style',8,'webp',9],[],e,s,gg)
_(oJH,tMH)
}
var lKH=_v()
_(fEH,lKH)
if(_oz(z,26,e,s,gg)){lKH.wxVkey=1
var eNH=_mz(z,'image',['binderror',27,'bindload',1,'class',2,'data-imgdegrade-mode',3,'data-new-src',4,'data-src',5,'lazyLoad',6,'mode',7,'src',8,'style',9,'webp',10],[],e,s,gg)
_(lKH,eNH)
}
var aLH=_v()
_(fEH,aLH)
if(_oz(z,38,e,s,gg)){aLH.wxVkey=1
var bOH=_mz(z,'image',['binderror',39,'bindload',1,'class',2,'data-imgdegrade-mode',3,'data-new-src',4,'data-src',5,'lazyLoad',6,'mode',7,'src',8,'style',9,'webp',10],[],e,s,gg)
_(aLH,bOH)
}
oJH.wxXCkey=1
oJH.wxXCkey=3
lKH.wxXCkey=1
lKH.wxXCkey=3
aLH.wxXCkey=1
aLH.wxXCkey=3
}
fEH.wxXCkey=1
fEH.wxXCkey=3
fEH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2d7d.wxml'] = [$gwx43_XC_11, './asyncPackages/standardLanding/2d7d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2d7d.wxml'] = $gwx43_XC_11( './asyncPackages/standardLanding/2d7d.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/2d7d";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/2d7d.js";define("asyncPackages/standardLanding/2d7d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=e().yx_req("./2ed2.js"),s=e().yx_req("./b952.js"),a=(e().yx_req("./1fcc.js"),e().yx_req("./8460.js")),i=e().yx_req("./b8a1.js")(t),o=e();!0!==o.$imgRecordNext&&(o.$imgRecordNext=!0,(0,a.addImgWeakNetListener)((function(){var t,r=null==(t=e())?void 0:t.page();r&&r.toast&&(r.showWeekNetWorkTime=Date.now(),r.toast({message:"网络环境差，图片加载异常，请切换网络或稍后重试~",timeout:3e3}))}))),i({properties:{src:{type:String,value:""},mode:{type:String,value:"scaleToFill"},lazyLoad:{type:Boolean,value:!0},webpConf:{type:Object,value:{width:"",height:"",watermark:"",quality:"",minify:"",isAuto:!1,isWithBackground:!1,isProgressive:!1,progressiveWith:"",progressiveHeight:"",useWebp:!0}},isWithEmptyBoder:{type:Boolean,value:!1},styleStr:{type:String},externalStyle:{type:String},pbgColor:{type:String,value:"#fff"},customPlaceholder:{type:String},isBlockImg:{type:Boolean,value:!1},imgDegradeMode:{type:String,value:""}},externalClasses:["bitc-image","custom-class","custom-cls"],behaviors:[(0,a.BehaviorFactory)({srcKey:"src",lazyLoadKey:"lazyLoad"})],data:{isShowPlaceholder:!1,useWebpUrl:(0,s.useWebpUrl)(),iOS15WebpAttr:(0,s.iOS15WebpAttr)(),deviceW:o.$systemInfo.getDeviceW(),deviceGrading:o.$deviceGrade.getSimpleDeviceGrading(),unblurPre:!1,state:1,imgUpgrade:!1},lifetimes:{created:function(){this.errorNum=0},attached:function(){try{var e=this.data,t=e.webpConf,s=void 0===t?{}:t,a=s.width,i=s.height,o=e.state;this.isML=parseInt(a,10)>=80||parseInt(i,10)>=80,this.jsState=this.isML?o:1}catch(e){r.log.error("error tag0:"+e.message)}this.jsState||(this.setData({state:1}),this.jsState=1)}},methods:{onImgRetry:function(e,t,r){this.data.isShowPlaceholder&&this.setData({isShowPlaceholder:!1}),this.setData({src:r})},getSecCategory:function(e,t){return void 0===e&&(e=!0),void 0===t&&(t=!1),e?"_webp":t?"_source":"_clip"},webpLoadError:function(e){var t;this.errorNum++;var r=e.target.dataset.src,s=void 0===r?"":r,a=s.indexOf(".webp")>-1,i=!(s.indexOf("@")>-1);(""===e.detail.errMsg||null!=(t=e.detail.errMsg)&&t.includes(this.data.src))&&(this.setData({isShowPlaceholder:!0}),this.bindImageError(e));var o={e:e,url:s,msg:this.getSecCategory(a,i)+"，报错时是否为原图:"+i+"，第"+this.errorNum+"次报错msg:"+(e.detail&&e.detail.errMsg)+"，原始路径: "+this.data.src};this.triggerEvent("error",o)},webpLoadSuccess:function(e){var t=this.data.src;this.bindImageSuccess(e);var r={e:e,url:t};this.triggerEvent("load",r),this.data.unblurPre&&this.setData({unblurPre:!1,state:1})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/2d7d.js'});require("asyncPackages/standardLanding/2d7d.js");$gwx43_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_12 || [];
function gz$gwx43_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[7],[3,'show']])
Z(z[4])
Z([3,'center'])
Z([3,'100'])
Z([[6],[[7],[3,'popData']],[3,'lotteryPop']])
Z([[9],[[8],'popData',[[7],[3,'popData']]],[[8],'showCloseBtn',[[7],[3,'showCloseBtn']]]])
Z([3,'lottery-ani'])
Z([[9],[[8],'popData',[[7],[3,'popData']]],[[8],'showCloseBtn',[1,true]]])
Z([3,'pop-content'])
Z(z[16])
Z(z[16])
Z([3,'BX_Class7 BX_Ani7'])
Z(z[1])
Z([3,'https://p1.meituan.net/travelcube/150c764b02e6e6467a82fdd42cd277c230730.png'])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'540rpx']]])
Z([3,'BX_Class6 BX_Ani6'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/4f31c0ee16b50dbc27d3978165cbae6134068.png'])
Z([[9],[[8],'width',[1,'704rpx']],[[8],'height',[1,'678rpx']]])
Z([3,'BX_Class5 BX_Ani5'])
Z(z[1])
Z(z[27])
Z(z[28])
Z([3,'BX_Class3 BX_Ani3'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/c9bc6d842379ed0a45b00c5aa7d1985b73599.png'])
Z([[9],[[8],'width',[1,'1750rpx']],[[8],'height',[1,'432rpx']]])
Z([3,'BX_Class2 BX_Ani2'])
Z(z[1])
Z([3,'https://p1.meituan.net/travelcube/d9e395c76b1aa46d5419610f2ea1539210004.png'])
Z([[9],[[8],'width',[1,'722rpx']],[[8],'height',[1,'398rpx']]])
Z([3,'BX_Class1 BX_Ani1'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/8c6303c146b42a79d61a797d98608edc30674.png'])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'213rpx']]])
Z([3,'animationEnd'])
Z([3,'BX_Class4 BX_Ani4'])
Z(z[15])
Z(z[18])
Z(z[18])
Z([a,[3,'pop-content pop-content-'],[[6],[[7],[3,'popData']],[3,'template']]])
Z([[6],[[7],[3,'popData']],[3,'popStyle']])
Z([[7],[3,'showCloseBtn']])
Z(z[0])
Z([3,'closeButton-style'])
Z(z[1])
Z([3,'https://p1.meituan.net/scarlett/0f1136ef5ddafb44270c28951bca10f63136.png'])
Z([[9],[[8],'width',[1,'54rpx']],[[8],'height',[1,'54rpx']]])
Z([3,'pop-bg'])
Z([[6],[[7],[3,'popData']],[3,'rewardPopPicUrl']])
Z([[6],[[7],[3,'popData']],[3,'bgSize']])
Z([3,'content'])
Z([[10],[[7],[3,'popData']]])
Z(z[50][2])
Z([3,'handler'])
Z([3,'btn'])
Z([3,'btn-bg'])
Z([3,'https://p1.meituan.net/travelcube/8495e0efdb03093b02f3a206e326354610448.png'])
Z([[9],[[8],'width',[1,'460rpx']],[[8],'height',[1,'140rpx']]])
Z([[6],[[7],[3,'popData']],[3,'isCountdown']])
Z(z[64])
Z([3,'display: inline'])
Z([3,'normal'])
Z([[7],[3,'subTitle']])
Z([3,'cash'])
Z(z[74])
Z(z[73])
Z([3,'reward-con'])
Z([[7],[3,'rewardCard']])
Z([[10],[[7],[3,'rewardCard']]])
Z([3,'reward-card'])
Z([[10],[[7],[3,'cashCard']]])
Z(z[80])
Z(z[80])
Z([a,[3,'reward-card '],[[7],[3,'cardClass']]])
Z([3,'reward-card-bg'])
Z([[2,'||'],[[7],[3,'bgUrl']],[1,'https://p1.meituan.net/travelcube/91679c5b24beda7be1bc838ec2e8ee289493.png']])
Z([[9],[[8],'width',[1,'186rpx']],[[8],'height',[1,'202rpx']]])
Z([[7],[3,'typeText']])
Z([[7],[3,'tips']])
Z([3,'couponList'])
Z(z[4])
Z([a,[3,'scroll '],[[2,'?:'],[[7],[3,'isScroll']],[1,'couponList-scroll-wrap'],[1,'couponList-scroll-wrap-false']]])
Z(z[1])
Z([[7],[3,'isScroll']])
Z([3,'couponList-wrap'])
Z([[7],[3,'cashValue']])
Z([3,'couponList-cash-typeIcon'])
Z([3,'https://p0.meituan.net/travelcube/d1ace5874458fcaeb20e6dd1f10c25131136.png'])
Z([[9],[[8],'width',[1,'36rpx']],[[8],'height',[1,'36rpx']]])
Z([3,'item'])
Z([[7],[3,'couponList']])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'couponList']],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]]])
Z([3,'couponList-coupon-bg'])
Z([3,'https://p0.meituan.net/travelcube/3638b65c3ecc9657e0ae5a73851258822340.png'])
Z([[9],[[8],'width',[1,'550rpx']],[[8],'height',[1,'130rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_12=true;
var x=['./asyncPackages/standardLanding/2d96.wxml'];d_[x[0]]={}
d_[x[0]]["lottery-ani"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':lottery-ani'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',20,e,s,gg)
var xC=_mz(z,'aebi',['class',21,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'aebi',['class',25,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'aebi',['class',29,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var cF=_mz(z,'aebi',['class',33,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,cF)
var hG=_mz(z,'aebi',['class',37,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,hG)
var oH=_mz(z,'aebi',['class',41,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,oH)
var cI=_mz(z,'view',['bind:animationend',45,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,48,e,s,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,1805)
_(oB,cI)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["pop-content"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':pop-content'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',50,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'aebi',['bindtap',53,'class',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(xC,oD)
}
var fE=_mz(z,'aebi',['class',58,'src',1,'webpConf',2],[],e,s,gg)
_(oB,fE)
var cF=_n('view')
_rz(z,cF,'class',61,e,s,gg)
var hG=_v()
_(cF,hG)
var oH=_oz(z,63,e,s,gg)
var cI=_gd(x[0],oH,e_,d_)
if(cI){
var oJ=_1z(z,62,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[0],1,2343)
var lK=_mz(z,'view',['bindtap',64,'class',1],[],e,s,gg)
var tM=_mz(z,'aebi',['class',66,'src',1,'webpConf',2],[],e,s,gg)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,69,e,s,gg)){aL.wxVkey=1
var eN=_mz(z,'geib',['bindcountdownEnd',70,'style',1],[],e,s,gg)
_(aL,eN)
}
aL.wxXCkey=1
aL.wxXCkey=3
_(cF,lK)
_(oB,cF)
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
d_[x[0]]["normal"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':normal'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,73,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["cash"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':cash'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',75,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,76,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',77,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,78,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
var hG=_oz(z,80,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,79,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],1,3258)
}
var oJ=_v()
_(oD,oJ)
var lK=_oz(z,82,e,s,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,81,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,3345)
fE.wxXCkey=1
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["reward-card"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':reward-card'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',84,e,s,gg)
var fE=_mz(z,'aebi',['class',85,'src',1,'webpConf',2],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,88,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,89,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["couponList"]=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var b=x[0]+':couponList'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/2d96.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['bounces',91,'class',1,'enhanced',2,'scrollY',3],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',95,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,96,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'aebi',['class',97,'src',1,'webpConf',2],[],e,s,gg)
_(oD,fE)
}
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,103,cI,oH,gg)){aL.wxVkey=1
var tM=_mz(z,'aebi',['class',104,'src',1,'webpConf',2],[],cI,oH,gg)
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return oJ
}
cF.wxXCkey=4
_2z(z,101,hG,e,s,gg,cF,'item','index','index')
oD.wxXCkey=1
oD.wxXCkey=3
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
var z=gz$gwx43_XC_12_1()
var xQH=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'lockScroll',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,14,e,s,gg)){oRH.wxVkey=1
var fSH=_v()
_(oRH,fSH)
var cTH=_oz(z,16,e,s,gg)
var hUH=_gd(x[0],cTH,e_,d_)
if(hUH){
var oVH=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
fSH.wxXCkey=3
hUH(oVH,oVH,fSH,gg)
gg.f=cur_globalf
}
else _w(cTH,x[0],1,383)
}
else{oRH.wxVkey=2
var cWH=_v()
_(oRH,cWH)
var oXH=_oz(z,18,e,s,gg)
var lYH=_gd(x[0],oXH,e_,d_)
if(lYH){
var aZH=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
cWH.wxXCkey=3
lYH(aZH,aZH,cWH,gg)
gg.f=cur_globalf
}
else _w(oXH,x[0],1,452)
}
oRH.wxXCkey=1
_(r,xQH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/2d96.wxml'] = [$gwx43_XC_12, './asyncPackages/standardLanding/2d96.wxml'];else __wxAppCode__['asyncPackages/standardLanding/2d96.wxml'] = $gwx43_XC_12( './asyncPackages/standardLanding/2d96.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/2d96";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/2d96.js";define("asyncPackages/standardLanding/2d96.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,(0,require("./_api.js").qw.getApp)().yx_req("./15e3.js").popup)({data:{showCloseBtn:!1},methods:{animationEnd:function(){this.setData({showCloseBtn:!0})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/2d96.js'});require("asyncPackages/standardLanding/2d96.js");$gwx43_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_13 || [];
function gz$gwx43_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'824rpx']]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[9],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'picModuleType']]]]],[[8],'itemStyle',[[12],[[6],[[7],[3,'tool']],[3,'calNewItemStyle']],[[5],[[5],[[5],[[5],[[7],[3,'current']]],[[6],[[7],[3,'popData']],[3,'skuBaseList']]],[[7],[3,'index']]],[[7],[3,'scroll2Left']]]]]],[[8],'index',[[7],[3,'index']]]],[[8],'sku',[[7],[3,'item']]]]])
Z([3,'skuCard'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_13=true;
var x=['./asyncPackages/standardLanding/45e8.wxml','./25cf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_13_1()
var e2H=e_[x[0]].i
_ai(e2H,x[1],e_,x[0],1,1)
var b3H=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var o4H=_n('view')
_rz(z,o4H,'class',5,e,s,gg)
var x5H=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(o4H,x5H)
var o6H=_v()
_(o4H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_v()
_(o0H,oBI)
var lCI=_oz(z,12,h9H,c8H,gg)
var aDI=_gd(x[0],lCI,e_,d_)
if(aDI){
var tEI=_1z(z,11,h9H,c8H,gg) || {}
var cur_globalf=gg.f
oBI.wxXCkey=3
aDI(tEI,tEI,oBI,gg)
gg.f=cur_globalf
}
else _w(lCI,x[0],1,576)
return o0H
}
o6H.wxXCkey=2
_2z(z,10,f7H,e,s,gg,o6H,'item','index','')
_(b3H,o4H)
_(r,b3H)
e2H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/45e8.wxml'] = [$gwx43_XC_13, './asyncPackages/standardLanding/45e8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/45e8.wxml'] = $gwx43_XC_13( './asyncPackages/standardLanding/45e8.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/45e8";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/45e8.js";define("asyncPackages/standardLanding/45e8.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./7ad3.js"),i=t().yx_req("./1838.js"),p=i(t().yx_req("./9af8.js")),o=i(t().yx_req("./8e21.js")),a=require("./1e23.js"),r=require("./d61a.js");(0,i(require("./2014.js")).default)({data:{current:0,scroll2Left:!0,autoPlaySpeed:2e3},pageLifetimes:{show:function(){this.reactiveteTimer()},hide:function(){this.stopTimer()}},lifetimes:{detached:function(){clearInterval(this.autoTimer),this.stopTimer()}},methods:{observerDy:function(t){var i,a,n=this;if(t.popData=(0,o.default)({},t.popData,{ext:{picModuleType:4,speed:2}}),this.popData=t.popData,this.popupIndex=t.popupIndex,this.popData&&this.popData.bgPic&&this.popData.skuBaseList){this.setData({show:!0,popData:this.popData});var s,u=+(null==(i=this.popData)||null==(a=i.ext)?void 0:a.speed)||2;if(!this.playIteration&&u){this.speed=1e3*u,this.playIteration=0;var c=(s=(0,p.default)(e.mark((function t(){return e.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n.playIteration+=1,!n.autoTimer&&n.autoPlay(n.speed,n.popData.skuBaseList.length),t.next=4,new Promise((function(){return setTimeout((function(){}),50)}));case 4:case"end":return t.stop()}}),t)}))),function(){return s.apply(this,arguments)});this.autoTimer||this.hasTimer||0!==this.playIteration||c()}}else this.triggerEvent("popupAction",{type:r.PopupFlowAction.Finish})},activeClick:function(t){var e,i,p=this;this.stopTimer();var o=t.currentTarget.dataset.idx,n=void 0===o?-999:o;this.triggerEvent("popupAction",{type:r.PopupFlowAction.ActiveClick,ext:{action:function(){if(p.popupIndex<p.popData.maxLength)p.triggerEvent("popupAction",{type:r.PopupFlowAction.Next});else if(p.popData.jumpUrl){var t=(0,a.parseJumpUrl)(p.popData);p.triggerEvent("popupAction",{type:r.PopupFlowAction.Jump,ext:{url:t}})}else p.triggerEvent("popupAction",{type:r.PopupFlowAction.Finish})},from:(null==(e=t.target)||null==(i=e.dataset)?void 0:i.from)||"",lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:n}}})},closePop:function(){var t=this;this.stopTimer(),this.setData({show:!1},(function(){t.triggerEvent("popupAction",{type:r.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:r.PopupFlowAction.Finish})}}})}))},autoPlay:function(t,e,i){var p=this;void 0===i&&(i=!0),this.hasTimer=!0,t&&(this.playIteration+=1,this.autoTimer=setInterval((function(){var t=i?1:-1,o=(p.data.current+t)%e;p.setData({current:o}),p.popupMvReport(o)}),t))},stopTimer:function(){clearInterval(this.autoTimer),this.autoTimer=void 0,this.reactive=!0,this.hasTimer=!1,this.playIteration=0},reactiveteTimer:function(t){var e=this;void 0===t&&(t=!0),setTimeout((function(){if(e.reactive&&0===e.playIteration&&e.speed){e.reactive=!1;var i=t?1:-1,p=(e.data.current+i)%e.popData.skuBaseList.length;e.setData({current:p}),!e.autoTimer&&e.autoPlay(e.speed,e.popData.skuBaseList.length,e.data.scroll2Left)}}),100)},onSkuImgLoad:function(){},popupMvReport:function(t){this.triggerEvent("popupAction",{type:r.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:t}}})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/45e8.js'});require("asyncPackages/standardLanding/45e8.js");$gwx43_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_14 || [];
function gz$gwx43_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([3,'top: -20rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'100'])
Z([3,'handler'])
Z([3,'bg'])
Z([[6],[[7],[3,'popData']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'640rpx']],[[8],'height',[1,'900rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_14=true;
var x=['./asyncPackages/standardLanding/4805.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_14_1()
var bGI=_mz(z,'agde',['showCloseButton',-1,'bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'type',10,'zIndex',11],[],e,s,gg)
var oHI=_mz(z,'aebi',['bindtap',13,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(bGI,oHI)
_(r,bGI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/4805.wxml'] = [$gwx43_XC_14, './asyncPackages/standardLanding/4805.wxml'];else __wxAppCode__['asyncPackages/standardLanding/4805.wxml'] = $gwx43_XC_14( './asyncPackages/standardLanding/4805.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/4805";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/4805.js";define("asyncPackages/standardLanding/4805.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,(0,require("./_api.js").qw.getApp)().yx_req("./15e3.js").popup)({});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/4805.js'});require("asyncPackages/standardLanding/4805.js");$gwx43_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_15 || [];
function gz$gwx43_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'activityName']]],[[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'ssfg']]])
Z([3,'popFinish'])
Z([1,'top:46rpx;right:80rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[7],[3,'show']])
Z(z[3])
Z([3,'center'])
Z([3,'100'])
Z([3,'bgContainer'])
Z([3,'shellImg'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'bgPic']]],[1,'https://p0.meituan.net/scarlett/716d4217add3ee2d874f0453361fd781655483.png']])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'760rpx']]])
Z([3,'onRotateEnd'])
Z([a,[3,'wheelContainer '],[[2,'?:'],[[7],[3,'isRotate']],[1,'rotate1'],[1,'']]])
Z([3,'wheelImg'])
Z([3,'https://p0.meituan.net/scarlett/93e2d0108042352f9aac59250f898f46151975.png'])
Z([[9],[[8],'width',[1,'470rpx']],[[8],'height',[1,'470rpx']]])
Z([3,'item'])
Z([[4],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]]])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'couponBagImg'])
Z([3,'https://p0.meituan.net/scarlett/64f1f6275b8adea0feeeeeb97e924dca4283.png'])
Z([[9],[[8],'width',[1,'123rpx']],[[8],'height',[1,'84rpx']]])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([3,'luck luckImg'])
Z([3,'https://p0.meituan.net/scarlett/d42120167ddc0abb627bf670105545c812870.png'])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([3,'onAnimationStart'])
Z([3,'pointerContainer'])
Z([3,'pointerImg'])
Z([3,'https://p0.meituan.net/scarlett/60b62c8af3e29f24de4dcb33c441e41154734.png'])
Z([[9],[[8],'width',[1,'238rpx']],[[8],'height',[1,'264rpx']]])
Z(z[38])
Z([3,'btnContainer'])
Z([3,'btnImg'])
Z([3,'https://p0.meituan.net/scarlett/ec22821e70c18b5cdd3a8c2d17be64fd54936.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
Z(z[1])
Z([1,'top:68rpx;right:80rpx;'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z(z[11])
Z(z[3])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'bgImg'])
Z([3,'https://p0.meituan.net/mpe/18b0061e050bb2fff88007cb1884a396646822.png'])
Z([[9],[[8],'width',[1,'750rpx']],[[8],'height',[1,'1049rpx']]])
Z([3,'titleImg'])
Z([3,'https://p0.meituan.net/mpe/06c4873a358f29cd8ea01b7d31d170be79313.png'])
Z([[9],[[8],'width',[1,'615rpx']],[[8],'height',[1,'231rpx']]])
Z(z[16])
Z([3,'https://p0.meituan.net/mpe/7d00fa40a3a761fdba839b2a64de316e412138.png'])
Z(z[18])
Z(z[19])
Z([a,z[20][1],z[20][2]])
Z(z[21])
Z([3,'https://p0.meituan.net/mpe/6aab9f0d4f16a51a7fbf1cba7db51ce5158078.png'])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z([3,'https://p0.meituan.net/mpe/f7481e3129323086c2d6da494bb99c0a10901.png'])
Z(z[30])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([a,[3,'luck luck'],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'https://p0.meituan.net/mpe/c5808e484e47a99498978747a62839683502.png'])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z([3,'https://p0.meituan.net/mpe/262104f284265d4e4b88ae36630059d9219773.png'])
Z(z[42])
Z(z[38])
Z(z[44])
Z(z[45])
Z([3,'https://p0.meituan.net/mpe/4e7959e9a6dceaf159b6f9a266ca51e144637.png'])
Z(z[47])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_15=true;
var x=['./asyncPackages/standardLanding/52bf.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_15_1()
var oJI=_v()
_(r,oJI)
if(_oz(z,0,e,s,gg)){oJI.wxVkey=1
var fKI=_mz(z,'agde',['bindclose',1,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var cLI=_n('view')
_rz(z,cLI,'class',15,e,s,gg)
var hMI=_mz(z,'aebi',['class',16,'src',1,'webpConf',2],[],e,s,gg)
_(cLI,hMI)
var oNI=_mz(z,'view',['bind:animationend',19,'class',1],[],e,s,gg)
var cOI=_mz(z,'aebi',['class',21,'src',1,'webpConf',2],[],e,s,gg)
_(oNI,cOI)
var oPI=_v()
_(oNI,oPI)
var lQI=function(tSI,aRI,eTI,gg){
var oVI=_v()
_(eTI,oVI)
if(_oz(z,27,tSI,aRI,gg)){oVI.wxVkey=1
var xWI=_mz(z,'aebi',['class',28,'src',1,'webpConf',2],[],tSI,aRI,gg)
_(oVI,xWI)
}
oVI.wxXCkey=1
oVI.wxXCkey=3
return eTI
}
oPI.wxXCkey=4
_2z(z,25,lQI,e,s,gg,oPI,'item','index','index')
var oXI=_v()
_(oNI,oXI)
var fYI=function(h1I,cZI,o2I,gg){
var o4I=_v()
_(o2I,o4I)
if(_oz(z,34,h1I,cZI,gg)){o4I.wxVkey=1
var l5I=_mz(z,'aebi',['class',35,'src',1,'webpConf',2],[],h1I,cZI,gg)
_(o4I,l5I)
}
o4I.wxXCkey=1
o4I.wxXCkey=3
return o2I
}
oXI.wxXCkey=4
_2z(z,32,fYI,e,s,gg,oXI,'item','index','index')
_(cLI,oNI)
var a6I=_mz(z,'view',['bind:tap',38,'class',1],[],e,s,gg)
var t7I=_mz(z,'aebi',['class',40,'src',1,'webpConf',2],[],e,s,gg)
_(a6I,t7I)
_(cLI,a6I)
var e8I=_mz(z,'view',['bind:tap',43,'class',1],[],e,s,gg)
var b9I=_mz(z,'aebi',['class',45,'src',1,'webpConf',2],[],e,s,gg)
_(e8I,b9I)
_(cLI,e8I)
_(fKI,cLI)
_(oJI,fKI)
}
else{oJI.wxVkey=2
var o0I=_mz(z,'agde',['bindclose',48,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var xAJ=_n('view')
_rz(z,xAJ,'class',62,e,s,gg)
var oBJ=_mz(z,'aebi',['class',63,'src',1,'webpConf',2],[],e,s,gg)
_(xAJ,oBJ)
var fCJ=_mz(z,'aebi',['class',66,'src',1,'webpConf',2],[],e,s,gg)
_(xAJ,fCJ)
var cDJ=_mz(z,'aebi',['class',69,'src',1,'webpConf',2],[],e,s,gg)
_(xAJ,cDJ)
var hEJ=_mz(z,'view',['bind:animationend',72,'class',1],[],e,s,gg)
var oFJ=_mz(z,'aebi',['class',74,'src',1,'webpConf',2],[],e,s,gg)
_(hEJ,oFJ)
var cGJ=_v()
_(hEJ,cGJ)
var oHJ=function(aJJ,lIJ,tKJ,gg){
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,80,aJJ,lIJ,gg)){bMJ.wxVkey=1
var oNJ=_mz(z,'aebi',['class',81,'src',1,'webpConf',2],[],aJJ,lIJ,gg)
_(bMJ,oNJ)
}
bMJ.wxXCkey=1
bMJ.wxXCkey=3
return tKJ
}
cGJ.wxXCkey=4
_2z(z,78,oHJ,e,s,gg,cGJ,'item','index','index')
var xOJ=_v()
_(hEJ,xOJ)
var oPJ=function(cRJ,fQJ,hSJ,gg){
var cUJ=_v()
_(hSJ,cUJ)
if(_oz(z,87,cRJ,fQJ,gg)){cUJ.wxVkey=1
var oVJ=_mz(z,'aebi',['class',88,'src',1,'webpConf',2],[],cRJ,fQJ,gg)
_(cUJ,oVJ)
}
cUJ.wxXCkey=1
cUJ.wxXCkey=3
return hSJ
}
xOJ.wxXCkey=4
_2z(z,85,oPJ,e,s,gg,xOJ,'item','index','index')
_(xAJ,hEJ)
var lWJ=_mz(z,'view',['bind:tap',91,'class',1],[],e,s,gg)
var aXJ=_mz(z,'aebi',['class',93,'src',1,'webpConf',2],[],e,s,gg)
_(lWJ,aXJ)
_(xAJ,lWJ)
var tYJ=_mz(z,'view',['bind:tap',96,'class',1],[],e,s,gg)
var eZJ=_mz(z,'aebi',['class',98,'src',1,'webpConf',2],[],e,s,gg)
_(tYJ,eZJ)
_(xAJ,tYJ)
_(o0I,xAJ)
_(oJI,o0I)
}
oJI.wxXCkey=1
oJI.wxXCkey=3
oJI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/52bf.wxml'] = [$gwx43_XC_15, './asyncPackages/standardLanding/52bf.wxml'];else __wxAppCode__['asyncPackages/standardLanding/52bf.wxml'] = $gwx43_XC_15( './asyncPackages/standardLanding/52bf.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/52bf";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/52bf.js";define("asyncPackages/standardLanding/52bf.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(require("./4cbe.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/52bf.js'});require("asyncPackages/standardLanding/52bf.js");$gwx43_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_16 || [];
function gz$gwx43_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleMaskClick'])
Z([[7],[3,'containerStyle']])
Z([[7],[3,'customIpxBarColor']])
Z([[7],[3,'hidden']])
Z([[7],[3,'isFullScreen']])
Z([[7],[3,'isCatchTouchMove']])
Z([[7],[3,'isShowIpxBar']])
Z([[7],[3,'legacyPopupHeight']])
Z([[7],[3,'lockScroll']])
Z([[7],[3,'maskStyle']])
Z([[7],[3,'show']])
Z([[7],[3,'mask']])
Z([[7],[3,'showCloseButton']])
Z([[7],[3,'slideAnimation']])
Z([[7],[3,'type']])
Z([[7],[3,'useLegacySlideAnimation']])
Z([[7],[3,'zIndex']])
Z([3,'mainContent'])
Z([a,[3,'max-height: '],[[7],[3,'maxHeight']],[3,'rpx; '],[[7],[3,'customStyle']]])
Z([3,'closePop'])
Z([3,'closeButton-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showCloseButton']]],[[7],[3,'closeBtnPosi']]])
Z([1,true])
Z([3,'https://p1.meituan.net/scarlett/0f1136ef5ddafb44270c28951bca10f63136.png'])
Z([[9],[[8],'width',[1,'54rpx']],[[8],'height',[1,'54rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_16=true;
var x=['./asyncPackages/standardLanding/548a.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_16_1()
var o2J=_mz(z,'gadc',['bind:maskclick',0,'containerStyle',1,'customIpxBarColor',1,'hidden',2,'isFullScreen',3,'isCatchTouchMove',4,'isShowIpxBar',5,'legacyPopupHeight',6,'lockScroll',7,'maskStyle',8,'show',9,'showMask',10,'showCloseButton',11,'slideAnimation',12,'type',13,'useLegacySlideAnimation',14,'zIndex',15],[],e,s,gg)
var x3J=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var o4J=_mz(z,'view',['bindtap',19,'class',1,'hidden',2],[],e,s,gg)
var f5J=_mz(z,'aebi',['isBlockImg',22,'src',1,'webpConf',2],[],e,s,gg)
_(o4J,f5J)
_(x3J,o4J)
var c6J=_n('slot')
_(x3J,c6J)
_(o2J,x3J)
_(r,o2J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/548a.wxml'] = [$gwx43_XC_16, './asyncPackages/standardLanding/548a.wxml'];else __wxAppCode__['asyncPackages/standardLanding/548a.wxml'] = $gwx43_XC_16( './asyncPackages/standardLanding/548a.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/548a";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/548a.js";define("asyncPackages/standardLanding/548a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,o,l,n,s,i,a,r,u,c=require("./_api.js").qw.getApp,g=require("./_api.js").qw.Component,p=c().yx_req("./1838.js"),h=c().yx_req("./b1d6.js"),v=p(c().yx_req("./b232.js")),d=c().yx_req("./2ed2.js"),y=c().yx_req("./76a9.js"),B=c().yx_req("./b8a1.js")(g),f=function(){var e=v.default.$systemInfo.systemInfo,t=e.screenHeight,o=void 0===t?0:t,l=e.screenWidth,n=void 0===l?0:l;return(o&&n&&o/n||0)<=1.775?"under":"top-right"};B({properties:{show:{type:Boolean,value:!1,observer:function(e){var t=this;this.data._lockClosePop=!0,e&&setTimeout((function(){d.log.info("closeTrigger newVal",t.data._lockClosePop),t.data._lockClosePop=!1}),400)}},mask:{type:Boolean,value:!0},closeOnClickMask:{type:Boolean,value:!0},containerStyle:{type:String,value:""},maskStyle:{type:String,value:""},type:{type:String,value:"center"},isFullScreen:{type:Boolean,value:!1},zIndex:{type:Number,value:100},isShowIpxBar:{type:Boolean,value:!0},customIpxBarColor:{type:String,value:"#fff"},isCatchTouchMove:{type:Boolean,value:!1},lockScroll:{type:Boolean,value:!1},showCloseButton:{type:Boolean,value:!1},closeBtnStyle:{type:String,value:""},closeBtnPosi:{type:String,value:f()},customStyle:{type:String},slideAnimation:{type:Boolean,value:!1}},data:{statusBarHeight:(null==(e=y)||null==(t=e.getSystemInfoSync())?void 0:t.statusBarHeight)||48,maxHeight:(0,h.convertPxToRpx)(((null==(o=c().$systemInfo)||null==(l=o.systemInfo)?void 0:l.screenHeight)||750)-(0,h.rpx2px)(96)-(0,h.rpx2px)(54)-(null==(n=y)||null==(s=n.getSystemInfoSync())?void 0:s.statusBarHeight)-((null==(i=y)||null==(a=i.getMenuButtonBoundingClientRect())?void 0:a.height)||40+(null==(r=y)||null==(u=r.getMenuButtonBoundingClientRect())?void 0:u.top)||40)),hidden:!1},attached:function(){var e=f();e!==this.data.closeBtnPosi&&this.setData({closeBtnPosi:e})},methods:{handleMaskClick:function(){this.data._lockClosePop||(this.triggerEvent("clickmask",{}),this.data.closeOnClickMask&&this.closeTrigger())},closePop:function(e){void 0===e&&(e={}),this.triggerEvent("clickclose",{}),this.closeTrigger(e)},closeTrigger:function(e){var t=this;void 0===e&&(e={}),this.setData({hidden:!0}),d.log.info("closeTrigger",this.data._lockClosePop),this.data._lockClosePop=!0,this.triggerEvent("beforeClose"),setTimeout((function(){t.triggerEvent("close",e),t.setData({hidden:!1,show:!1})}),200)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/548a.js'});require("asyncPackages/standardLanding/548a.js");$gwx43_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_17 || [];
function gz$gwx43_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[7],[3,'show']])
Z(z[1])
Z([3,'center'])
Z([3,'100'])
Z([3,'free-pop'])
Z([3,'bg'])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'640rpx']]])
Z([[7],[3,'day']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_17=true;
var x=['./asyncPackages/standardLanding/582d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_17_1()
var o8J=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'mask',6,'maskStyle',7,'show',8,'showCloseButton',9,'type',10,'zIndex',11],[],e,s,gg)
var c9J=_n('view')
_rz(z,c9J,'class',13,e,s,gg)
var lAK=_mz(z,'aebi',['class',14,'src',1,'webpConf',2],[],e,s,gg)
_(c9J,lAK)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,17,e,s,gg)){o0J.wxVkey=1
}
o0J.wxXCkey=1
_(o8J,c9J)
_(r,o8J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/582d.wxml'] = [$gwx43_XC_17, './asyncPackages/standardLanding/582d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/582d.wxml'] = $gwx43_XC_17( './asyncPackages/standardLanding/582d.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/582d";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/582d.js";define("asyncPackages/standardLanding/582d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(t)(new function(){this.methods={showDrawResult:function(){var t=this,e=(new Date).getTime(),i=this.data.popData.endTime,a=void 0===i?0:i;if(a&&!this.resultCountTimeInterval){var s,n=a,r=a-e,o=864e5;r>o&&(n=e+r%o,s=Math.floor(r/o)),this.setData({day:s,endTimeNoDay:n}),this.resultCountTimeInterval=setInterval((function(){a>=(e=1e3*(e/1e3+1))?t.setData({resultNowTime:e}):(clearInterval(t.resultCountTimeInterval),t.resultCountTimeInterval=null,t.triggerEvent("timeout"))}),1e3)}},close:function(){this.triggerEvent("activeClick")}},this.properties={show:{type:Boolean},popData:{type:Object,observer:function(t){this.showDrawResult()}}},this.data={}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/582d.js'});require("asyncPackages/standardLanding/582d.js");$gwx43_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_18 || [];
function gz$gwx43_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([3,'top: 26rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'gift gift-ani'])
Z([3,'gift-bg'])
Z([3,'https://p0.meituan.net/travelcube/3ac19f1b2477896086b996a1827447da29523.png'])
Z([[9],[[8],'width',[1,'610rpx']],[[8],'height',[1,'610rpx']]])
Z([[6],[[7],[3,'popData']],[3,'gifts']])
Z([3,'index'])
Z([a,[3,'gift-item gift-item-len-'],[[6],[[6],[[7],[3,'popData']],[3,'gifts']],[3,'length']],[3,' gift-item-'],[[6],[[7],[3,'item']],[3,'type']],[3,' gift-item-'],[[7],[3,'index']]])
Z([3,'gift-item-bg'])
Z([[6],[[7],[3,'item']],[3,'bg']])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'190rpx']]])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[7],[3,'popData']],[3,'showCountdown']])
Z([3,'handler'])
Z([[6],[[7],[3,'popData']],[3,'countdownTime']])
Z([1,1500])
Z([3,'countdown'])
Z([3,'display: inline'])
Z(z[26])
Z([3,'footer-bg'])
Z([3,'https://p0.meituan.net/travelcube/cb6b76e9f3350fdf7376047b418bf68916867.png'])
Z([[9],[[8],'width',[1,'598rpx']],[[8],'height',[1,'316rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_18=true;
var x=['./asyncPackages/standardLanding/5aea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_18_1()
var tCK=_mz(z,'agde',['showCloseButton',-1,'bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'type',10,'zIndex',11],[],e,s,gg)
var eDK=_n('view')
_rz(z,eDK,'class',13,e,s,gg)
var oFK=_n('view')
_rz(z,oFK,'class',14,e,s,gg)
var xGK=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(oFK,xGK)
var oHK=_v()
_(oFK,oHK)
var fIK=function(hKK,cJK,oLK,gg){
var oNK=_n('view')
_rz(z,oNK,'class',20,hKK,cJK,gg)
var aPK=_mz(z,'aebi',['class',21,'src',1,'webpConf',2],[],hKK,cJK,gg)
_(oNK,aPK)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,24,hKK,cJK,gg)){lOK.wxVkey=1
}
lOK.wxXCkey=1
_(oLK,oNK)
return oLK
}
oHK.wxXCkey=4
_2z(z,18,fIK,e,s,gg,oHK,'item','index','index')
_(eDK,oFK)
var bEK=_v()
_(eDK,bEK)
if(_oz(z,25,e,s,gg)){bEK.wxVkey=1
var tQK=_mz(z,'geib',['bindcountdownEnd',26,'countdown',1,'delay',2,'id',3,'style',4],[],e,s,gg)
_(bEK,tQK)
}
var eRK=_mz(z,'aebi',['bindtap',31,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(eDK,eRK)
bEK.wxXCkey=1
bEK.wxXCkey=3
_(tCK,eDK)
_(r,tCK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5aea.wxml'] = [$gwx43_XC_18, './asyncPackages/standardLanding/5aea.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5aea.wxml'] = $gwx43_XC_18( './asyncPackages/standardLanding/5aea.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/5aea";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/5aea.js";define("asyncPackages/standardLanding/5aea.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,(0,require("./_api.js").qw.getApp)().yx_req("./15e3.js").popup)({methods:{handler:function(){var e;null==(e=this.selectComponent("#countdown"))||e.clearTimer(),this.triggerEvent("handler")}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/5aea.js'});require("asyncPackages/standardLanding/5aea.js");$gwx43_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_19 || [];
function gz$gwx43_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isCatchTouchMove']],[1,'handleTouchMove'],[1,'']])
Z([a,[3,'bitc-pop bitc-pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'bitc-pop--show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'hidden']],[1,'bitc-pop--hide'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'slideAnimation']],[1,'slide-animation'],[1,'']]])
Z([a,[3,'--bottom:'],[[12],[[6],[[7],[3,'tools']],[3,'calBottom']],[[5],[[5],[[5],[[5],[[7],[3,'isIpx']]],[[7],[3,'type']]],[[7],[3,'isShowIpxBar']]],[[7],[3,'isShowTabBarBlock']]]],[3,';'],[[7],[3,'popupStyle']],[3,';']])
Z([[7],[3,'showMask']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'isIpx']],[[7],[3,'show']]],[[2,'==='],[[7],[3,'type']],[1,'bottom']]],[[7],[3,'isShowIpxBar']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_19=true;
var x=['./asyncPackages/standardLanding/5bd2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_19_1()
var xUK=_mz(z,'view',['catch:touchmove',0,'class',1,'style',1],[],e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,3,e,s,gg)){oVK.wxVkey=1
}
var fWK=_n('slot')
_(xUK,fWK)
oVK.wxXCkey=1
_(r,xUK)
var oTK=_v()
_(r,oTK)
if(_oz(z,4,e,s,gg)){oTK.wxVkey=1
}
oTK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5bd2.wxml'] = [$gwx43_XC_19, './asyncPackages/standardLanding/5bd2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5bd2.wxml'] = $gwx43_XC_19( './asyncPackages/standardLanding/5bd2.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/5bd2";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/5bd2.js";define("asyncPackages/standardLanding/5bd2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a,t=require("./_api.js").qw.getApp,i=require("./_api.js").qw.getCurrentPages,n=require("./_api.js").qw.Component,o=t().yx_req("./1838.js")(t().yx_req("./2514.js")),l=t().yx_req("./69aa.js"),s=t().yx_req("./1fcc.js"),r=t().yx_req("./b1d6.js"),u=t().yx_req("./913d.js"),h=t().yx_req("./b8a1.js")(n),d=t(),c=["pages/index/index","pages/categorySkuList/index","pages/cookbook/index","pages/cart/index","pages/userCenter/index"];h({attached:function(){var e=this;this.onTabBarHide=function(){e.setData({isShowTabBarBlock:!1,hideAnimation:!0})},this.onTabBarShow=function(){e.setData({hideAnimation:!1,isShowTabBarBlock:(0,s.isCustomTab)()})},this.hiddenFlag=!1,o.default.on(l.SHOW_TAB_BAR,this.onTabBarShow),o.default.on(l.HIDE_TAB_BAR,this.onTabBarHide),this.initCurrentPage()},detached:function(){var e,a;o.default.off(l.SHOW_TAB_BAR,this.onTabBarShow),o.default.off(l.HIDE_TAB_BAR,this.onTabBarHide),this.data.lockScroll&&!this.hiddenFlag&&(null==(e=this.$current_page)||null==(a=e.updatePopCount)||a.call(e,-1),this.hiddenFlag=!0)},properties:{show:{type:Boolean,value:!1,observer:function(e){var a,t,i,n;this.initCurrentPage(),e?(this.showTabBarBlock(),this.data.lockScroll&&(null==(a=this.$current_page)||null==(t=a.updatePopCount)||t.call(a,1),this.hiddenFlag=!1)):(this.hideTabBarBlock(),this.data.lockScroll&&!this.hiddenFlag&&(null==(i=this.$current_page)||null==(n=i.updatePopCount)||n.call(i,-1),this.hiddenFlag=!0))}},showMask:{type:Boolean,value:!0},showOverlay:{type:Boolean,value:!0},lockScroll:{type:Boolean,value:!1},type:{type:String,value:"center"},isFullScreen:{type:Boolean,value:!1},zIndex:{type:Number,value:100},isShowIpxBar:{type:Boolean,value:!0},customIpxBarColor:{type:String,value:"#fff"},containerStyle:{type:String,value:""},maskStyle:{type:String,value:""},showTabBarBlock:{type:Boolean,value:!0},slideAnimation:{type:Boolean,value:!1},hidden:{type:Boolean,value:!1}},data:{isIpx:null==d||null==(e=d.getModule("systemInfo"))||null==(a=e.getSystemInfo())?void 0:a.isIpx,isShowTabBarBlock:!1},ready:function(){var e,a,t=null==d||null==(e=d.getModule("systemInfo"))||null==(a=e.getSystemInfo())?void 0:a.isIpx,i={};t!==this.data.isIpx&&(i.isIpx=t),"{}"!==JSON.stringify(i)&&this.setData(i)},methods:{handleMaskClick:function(){this.triggerEvent("maskclick",{})},handleTouchMove:function(){},showTabBarBlock:function(){var e=(0,r.getCurrentPageMapRoute)();null==d||d.openSourceType,u.OpenSourceType.MMP_TAB,this.data.showTabBarBlock&&-1!==c.indexOf(e)&&this.setData({isShowTabBarBlock:!0})},hideTabBarBlock:function(){this.data.showTabBarBlock&&this.setData({isShowTabBarBlock:!1})},_getPageId:function(e){return e.getPageId&&"function"==typeof e.getPageId?e.getPageId():e.__wxWebviewId__},initCurrentPage:function(){var e=this;if(!this.$current_page){var a=this._getPageId(this);this.$current_page=i().filter((function(t){return e._getPageId(t)===a}))[0]}}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/5bd2.js'});require("asyncPackages/standardLanding/5bd2.js");$gwx43_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_20 || [];
function gz$gwx43_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[2])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-result-pop'])
Z([3,'draw-result-pop__content-bg'])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/mallimgs/40bcba8a8c3b8f113ea862023ac705d9560451.png']])
Z([[9],[[8],'width',[1,'609rpx']],[[8],'height',[1,'609rpx']]])
Z([3,'handleCloseDrawResultPop'])
Z([3,'draw-result-pop__btn'])
Z([3,'draw-result-pop__btn-bg'])
Z([3,'https://p1.meituan.net/mallimgs/1eccb003f7ba42e9919fffd00a3c493278767.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_20=true;
var x=['./asyncPackages/standardLanding/5f2e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_20_1()
var hYK=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var oZK=_n('view')
_rz(z,oZK,'class',14,e,s,gg)
var c1K=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(oZK,c1K)
var o2K=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var l3K=_mz(z,'aebi',['class',20,'src',1,'webpConf',2],[],e,s,gg)
_(o2K,l3K)
_(oZK,o2K)
_(hYK,oZK)
_(r,hYK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/5f2e.wxml'] = [$gwx43_XC_20, './asyncPackages/standardLanding/5f2e.wxml'];else __wxAppCode__['asyncPackages/standardLanding/5f2e.wxml'] = $gwx43_XC_20( './asyncPackages/standardLanding/5f2e.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/5f2e";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/5f2e.js";define("asyncPackages/standardLanding/5f2e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("./_api.js").qw.getApp)().yx_req("./1838.js"),e=require("./d61a.js"),o=t(require("./21a1.js"));(0,t(require("./2014.js")).default)({methods:{observerDy:function(t){this.dyProps=t,this.popData=t.popData,this.popupIndex=t.popupIndex,this.setData({popData:this.popData}),this.showDrawResult(),(0,e.dispatchAction)(this,o.default,e.PopupFlowAction.Show)},popClick:function(t){var o,p,i=this;this.triggerEvent("popupAction",{type:e.PopupFlowAction.ActiveClick,ext:{action:function(){if(i.popupIndex<i.popData.maxLength)i.triggerEvent("popupAction",{type:e.PopupFlowAction.Next});else{var t,o,p=((null==(t=i.data)||null==(o=t.dyProps)?void 0:o.popData)||{}).jumpUrl;p?i.triggerEvent("popupAction",{type:e.PopupFlowAction.Jump,ext:{url:p}}):i.popFinish()}},from:(null==(o=t.target)||null==(p=o.dataset)?void 0:p.from)||"",lxData:{popup_type:1,module_index_id:this.popupIndex,index_id:-999}}})},popFinish:function(){var t=this;this.triggerEvent("popupAction",{type:e.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:e.PopupFlowAction.Finish})}}})},showDrawResult:function(){var t=this,o=(new Date).getTime(),p=this.popData.endTime;p&&(this.resultCountTimeInterval||(this.resultCountTimeInterval=setInterval((function(){p>=(o=1e3*(o/1e3+1))?t.setData({resultNowTime:o}):(clearInterval(t.resultCountTimeInterval),t.resultCountTimeInterval=null,(0,e.toast)(e.TOAST_RESULT_TIMEOUT[0]),t.handleCloseDrawResultPop())}),1e3)))},handleCloseDrawResultPop:function(){(0,e.dispatchAction)(this,o.default,e.PopupFlowAction.ActiveClick)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/5f2e.js'});require("asyncPackages/standardLanding/5f2e.js");$gwx43_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_21 || [];
function gz$gwx43_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-result-pop'])
Z([3,'draw-result-pop__content-bg'])
Z([3,'https://p0.meituan.net/mallimgs/40bcba8a8c3b8f113ea862023ac705d9560451.png'])
Z([[9],[[8],'width',[1,'609rpx']],[[8],'height',[1,'609rpx']]])
Z([3,'handleCloseDrawResultPop'])
Z([3,'draw-result-pop__btn'])
Z([3,'draw-result-pop__btn-bg'])
Z([3,'https://p1.meituan.net/mallimgs/1eccb003f7ba42e9919fffd00a3c493278767.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_21=true;
var x=['./asyncPackages/standardLanding/6011.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_21_1()
var t5K=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var e6K=_n('view')
_rz(z,e6K,'class',14,e,s,gg)
var b7K=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(e6K,b7K)
var o8K=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var x9K=_mz(z,'aebi',['class',20,'src',1,'webpConf',2],[],e,s,gg)
_(o8K,x9K)
_(e6K,o8K)
_(t5K,e6K)
_(r,t5K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/6011.wxml'] = [$gwx43_XC_21, './asyncPackages/standardLanding/6011.wxml'];else __wxAppCode__['asyncPackages/standardLanding/6011.wxml'] = $gwx43_XC_21( './asyncPackages/standardLanding/6011.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/6011";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/6011.js";define("asyncPackages/standardLanding/6011.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(require("./5e1c.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/6011.js'});require("asyncPackages/standardLanding/6011.js");$gwx43_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_22 || [];
function gz$gwx43_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showRender']])
Z([3,'handlePopupAction'])
Z([3,'activeClick'])
Z([3,'handlePopFinish'])
Z([3,'popShown'])
Z([3,'timeout'])
Z([3,'willGoLandPage'])
Z([3,'popup-render'])
Z([[7],[3,'isPopupFlow']])
Z([[7],[3,'popData']])
Z([[7],[3,'currentIndex']])
Z([[7],[3,'popupType']])
Z([[7],[3,'renderData']])
Z(z[0])
Z([[7],[3,'showDrawPop']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[8])
Z(z[9])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[14])
Z([[7],[3,'showDrawResultPop']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[24])
Z([[7],[3,'showCentBuyList']])
Z(z[1])
Z(z[8])
Z(z[9])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[36])
Z([[7],[3,'showLotteryWheel']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[44])
Z([[7],[3,'showFreeResultPop']])
Z(z[2])
Z(z[9])
Z(z[53])
Z([[7],[3,'showDynamicPopup']])
Z(z[1])
Z([[7],[3,'templateKey']])
Z([[9],[[9],[[9],[[9],[[8],'popupType',[[7],[3,'popupType']]],[[8],'popupIndex',[[7],[3,'currentIndex']]]],[[8],'popData',[[7],[3,'popData']]]],[[8],'show',[[7],[3,'showDynamicPopup']]]],[[8],'longTermActivityType',[[7],[3,'longTermActivityType']]]])
Z([[7],[3,'showCouponPopup']])
Z(z[1])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[61])
Z([[7],[3,'showRedPacketPopup']])
Z(z[1])
Z([1,true])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[67])
Z([[7],[3,'showDropCoupon']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'backgroundColor']]],[1,'']])
Z(z[2])
Z(z[3])
Z(z[6])
Z([3,'useNow'])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'btnColor']]],[1,'']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'btnLink']]],[1,'']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']]],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'btnLabel']]],[1,'']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'couponList']]],[[4],[[5]]]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'popData']],[[6],[[6],[[7],[3,'popData']],[3,'popupPictureInfo']],[3,'url']]],[1,'']])
Z(z[74])
Z([[7],[3,'showVMarketSku']])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[86])
Z([[7],[3,'showPrePayment']])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[91])
Z([[7],[3,'showShareSkuPop']])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[96])
Z([[7],[3,'showPromotionPop']])
Z(z[9])
Z([3,'promotionPopupClick'])
Z([3,'promotionPopupClose'])
Z([3,'promotionPopupCompMounted'])
Z([3,'promotionPopupFinish'])
Z([3,'promotionPopupGoto'])
Z([3,'promotionPopupMounted'])
Z([3,'promotionPopupNext'])
Z([3,'promotionPopupNoPop'])
Z([3,'promotionPopupStart'])
Z([3,'promotion-popup'])
Z([[7],[3,'showMtBanner']])
Z([[7],[3,'showCutOffOrderPop']])
Z(z[1])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_22=true;
var x=['./asyncPackages/standardLanding/61b3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_22_1()
var fAL=_v()
_(r,fAL)
if(_oz(z,0,e,s,gg)){fAL.wxVkey=1
var hQL=_mz(z,'fafi',['bind:popupAction',1,'bindactiveClick',1,'bindpopFinish',2,'bindpopShown',3,'bindtimeout',4,'bindwillGoLandPage',5,'id',6,'isPopupFlow',7,'popupData',8,'popupIndex',9,'popupType',10,'renderData',11,'show',12],[],e,s,gg)
_(fAL,hQL)
}
var cBL=_v()
_(r,cBL)
if(_oz(z,14,e,s,gg)){cBL.wxVkey=1
var oRL=_mz(z,'iidg',['bind:popupAction',15,'bindactiveClick',1,'bindpopFinish',2,'isPopupFlow',3,'popData',4,'popupData',5,'popupIndex',6,'popupType',7,'show',8],[],e,s,gg)
_(cBL,oRL)
}
var hCL=_v()
_(r,hCL)
if(_oz(z,24,e,s,gg)){hCL.wxVkey=1
var cSL=_mz(z,'edfa',['bind:popupAction',25,'bindactiveClick',1,'bindpopFinish',2,'bindtimeout',3,'bindwillGoLandPage',4,'isPopupFlow',5,'popData',6,'popupData',7,'popupIndex',8,'popupType',9,'show',10],[],e,s,gg)
_(hCL,cSL)
}
var oDL=_v()
_(r,oDL)
if(_oz(z,36,e,s,gg)){oDL.wxVkey=1
var oTL=_mz(z,'bbaf',['bind:popupAction',37,'isPopupFlow',1,'popData',2,'popupData',3,'popupIndex',4,'popupType',5,'show',6],[],e,s,gg)
_(oDL,oTL)
}
var cEL=_v()
_(r,cEL)
if(_oz(z,44,e,s,gg)){cEL.wxVkey=1
var lUL=_mz(z,'gbia',['bind:popupAction',45,'bindactiveClick',1,'bindpopFinish',2,'isPopupFlow',3,'popData',4,'popupIndex',5,'popupType',6,'show',7],[],e,s,gg)
_(cEL,lUL)
}
var oFL=_v()
_(r,oFL)
if(_oz(z,53,e,s,gg)){oFL.wxVkey=1
var aVL=_mz(z,'fgbf',['bindactiveClick',54,'popData',1,'show',2],[],e,s,gg)
_(oFL,aVL)
}
var lGL=_v()
_(r,lGL)
if(_oz(z,57,e,s,gg)){lGL.wxVkey=1
var tWL=_mz(z,'cfib',['bind:popupAction',58,'dyKey',1,'dyProps',2],[],e,s,gg)
_(lGL,tWL)
}
var aHL=_v()
_(r,aHL)
if(_oz(z,61,e,s,gg)){aHL.wxVkey=1
var eXL=_mz(z,'ehdb',['bind:popupAction',62,'popData',1,'popupIndex',2,'popupType',3,'show',4],[],e,s,gg)
_(aHL,eXL)
}
var tIL=_v()
_(r,tIL)
if(_oz(z,67,e,s,gg)){tIL.wxVkey=1
var bYL=_mz(z,'dadd',['bind:popupAction',68,'justUseDetainCoupon',1,'popData',2,'popupIndex',3,'popupType',4,'show',5],[],e,s,gg)
_(tIL,bYL)
}
var eJL=_v()
_(r,eJL)
if(_oz(z,74,e,s,gg)){eJL.wxVkey=1
var oZL=_mz(z,'bdjf',['bgColor',75,'bindactiveClick',1,'bindclose',2,'bindwillGoLandPage',3,'btnAction',4,'btnColor',5,'btnLink',6,'btnTxt',7,'couponData',8,'dropCouponPic',9,'showDrop',10],[],e,s,gg)
_(eJL,oZL)
}
var bKL=_v()
_(r,bKL)
if(_oz(z,86,e,s,gg)){bKL.wxVkey=1
var x1L=_mz(z,'bjaj',['bindactiveClick',87,'bindpopFinish',1,'popData',2,'show',3],[],e,s,gg)
_(bKL,x1L)
}
var oLL=_v()
_(r,oLL)
if(_oz(z,91,e,s,gg)){oLL.wxVkey=1
var o2L=_mz(z,'ddjh',['bindactiveClick',92,'bindpopFinish',1,'popData',2,'show',3],[],e,s,gg)
_(oLL,o2L)
}
var xML=_v()
_(r,xML)
if(_oz(z,96,e,s,gg)){xML.wxVkey=1
var f3L=_mz(z,'efed',['bindactiveClick',97,'bindpopFinish',1,'popData',2,'show',3],[],e,s,gg)
_(xML,f3L)
}
var oNL=_v()
_(r,oNL)
if(_oz(z,101,e,s,gg)){oNL.wxVkey=1
var c4L=_mz(z,'jafa',['apiData',102,'bindclick',1,'bindclose',2,'bindcompMounted',3,'bindfinish',4,'bindgoto',5,'bindmounted',6,'bindnext',7,'bindnoPop',8,'bindstart',9,'id',10],[],e,s,gg)
_(oNL,c4L)
}
var fOL=_v()
_(r,fOL)
if(_oz(z,113,e,s,gg)){fOL.wxVkey=1
}
var cPL=_v()
_(r,cPL)
if(_oz(z,114,e,s,gg)){cPL.wxVkey=1
var h5L=_mz(z,'cbde',['bind:popupAction',115,'popData',1],[],e,s,gg)
_(cPL,h5L)
}
fAL.wxXCkey=1
fAL.wxXCkey=3
cBL.wxXCkey=1
cBL.wxXCkey=3
hCL.wxXCkey=1
hCL.wxXCkey=3
oDL.wxXCkey=1
oDL.wxXCkey=3
cEL.wxXCkey=1
cEL.wxXCkey=3
oFL.wxXCkey=1
oFL.wxXCkey=3
lGL.wxXCkey=1
lGL.wxXCkey=3
aHL.wxXCkey=1
aHL.wxXCkey=3
tIL.wxXCkey=1
tIL.wxXCkey=3
eJL.wxXCkey=1
eJL.wxXCkey=3
bKL.wxXCkey=1
bKL.wxXCkey=3
oLL.wxXCkey=1
oLL.wxXCkey=3
xML.wxXCkey=1
xML.wxXCkey=3
oNL.wxXCkey=1
oNL.wxXCkey=3
fOL.wxXCkey=1
cPL.wxXCkey=1
cPL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/61b3.wxml'] = [$gwx43_XC_22, './asyncPackages/standardLanding/61b3.wxml'];else __wxAppCode__['asyncPackages/standardLanding/61b3.wxml'] = $gwx43_XC_22( './asyncPackages/standardLanding/61b3.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/61b3";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/61b3.js";define("asyncPackages/standardLanding/61b3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,i=e().yx_req("./1838.js")(require("./633f.js")),q=require("./8733.js"),s=e().yx_req("./b8a1.js")(r);(0,q.init)(),s(i.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/61b3.js'});require("asyncPackages/standardLanding/61b3.js");$gwx43_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_23 || [];
function gz$gwx43_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_23=true;
var x=['./asyncPackages/standardLanding/77d2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_23_1()
var c7L=_n('slot')
_(r,c7L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/77d2.wxml'] = [$gwx43_XC_23, './asyncPackages/standardLanding/77d2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/77d2.wxml'] = $gwx43_XC_23( './asyncPackages/standardLanding/77d2.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/77d2";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/77d2.js";define("asyncPackages/standardLanding/77d2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=e().yx_req("./1838.js"),i=r(e().yx_req("./8e21.js")),s=require("./24f9.js"),o=r(e().yx_req("./012c.js"));e().yx_req("./b8a1.js")(t),(0,s.defineComponent)({behaviors:[(0,o.default)("mv-component")],propTypes:null,properties:{isOnlyTriggerEvent:Boolean,bid:String,lxParams:{type:Object,observer:function(e){if(e&&"{}"!==JSON.stringify(e)){var t=this.data,r=t.reportImmediately,s=t.bid;this.lxVal=(0,i.default)({},e,e.otherCustomVal||{}),this.lxVal.otherCustomVal&&delete this.lxVal.otherCustomVal,r?this.handleReport({bid:s,lxParams:this.lxVal}):this.handleReportIdCache||this.reportIfAlreadyShow()}}},customStyle:String,noData:{type:Boolean,value:!1,observer:function(e){if(e){var t=this.data,r=t.reportImmediately,i=t.bid;r?this.handleReport({bid:i}):this.reportIfAlreadyShow()}}},reportImmediately:Boolean,delay:{type:Number,value:0},duration:Number,handleReportId:{type:String,observer:function(e){var t=this;e&&this.handleReportIdCache&&(this.observer&&this.observer.disconnect(),setTimeout((function(){t.isReport=!1,t.createObsever()}),this.data.duration||0)),this.handleReportIdCache=e}},viewportMargins:{type:Object,required:!1}},options:{multipleSlots:!0,virtualHost:!0},externalClasses:["customer-style"],ready:function(){this.createObsever()},methods:{createObsever:function(){var e=this;this.observer&&this.observer.disconnect(),this.data.viewportMargins?this.observer=this.createIntersectionObserver().relativeToViewport(this.data.viewportMargins):this.observer=this.createIntersectionObserver().relativeToViewport(),this.observer.observe(".mvComp",(function(t){var r=e.data,i=r.bid,s=r.noData,o=r.isOnlyTriggerEvent,a=r.delay,n=function(){s?e.handleReport({bid:i}):(o||e.lxVal&&"{}"!==JSON.stringify(e.lxVal))&&(e.handleReport({bid:i,lxParams:e.lxVal}),e.isReport=!0),e.isShow=!0};t.intersectionRatio>0?a?e.timer=setTimeout((function(){n()}),a):n():e.timer&&clearTimeout(e.timer)}))},reset:function(){return this.isReport=!1,!0},reuse:function(e){this.isReport=e},reportIfAlreadyShow:function(){var e=this.data,t=e.bid,r=e.noData;this.isShow&&!this.isReport&&this.handleReport({bid:t,lxParams:r?{}:this.lxVal})},handleReport:function(e){this.isReport||(this.isReport=!0,this.triggerEvent("mvReport",e))}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/77d2.js'});require("asyncPackages/standardLanding/77d2.js");$gwx43_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_24 || [];
function gz$gwx43_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([3,'margin: 84rpx 0 40rpx 0;'])
Z([3,'toUseReward'])
Z([3,'reward-pop'])
Z([a,[3,'height:'],[[7],[3,'rewardBgHeight']],[3,'rpx;background:url('],[[7],[3,'rewardBg']],[3,') no-repeat center;background-size:cover;']])
Z([[2,'==='],[[7],[3,'titleTheme']],[1,'detain']])
Z([3,'reward-pop__title-detain-image'])
Z([3,'https://p0.meituan.net/scarlett/aa82bbbc12dd476b5ccd8d7b01d40e3b14733.png'])
Z([[9],[[8],'width',[1,'480rpx']],[[8],'height',[1,'112rpx']]])
Z([3,'reward-pop__countdownWrap'])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[2,'==='],[[7],[3,'titleTheme']],[1,'detain']],[1,10],[1,0]],[3,'rpx;']])
Z([3,'https://p1.meituan.net/mallimgs/2fa8ef1a1e3825dd19c77358720eb7815301.png'])
Z([[9],[[8],'width',[1,'62rpx']],[[8],'height',[1,'62rpx']]])
Z(z[25])
Z(z[26])
Z(z[25])
Z(z[26])
Z(z[19])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']]])
Z([3,'sku'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([3,'reward-pop__skuItem'])
Z([3,'reward-pop__skuItem-tag'])
Z([3,'https://p0.meituan.net/mallimgs/aa381ef3ab650a361cef76e37e8d50b96182.png'])
Z([[9],[[8],'width',[1,'134rpx']],[[8],'height',[1,'56rpx']]])
Z([3,'reward-pop__skuImg2'])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuPic']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'gifPicUrl']]],[[2,'&&'],[[6],[[7],[3,'sku']],[3,'skuPic']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]]],[1,'https://p0.meituan.net/mpe/789504cc7c28ae2ecd4151a6c557ca341958.png']])
Z([[9],[[8],'width',[1,'155rpx']],[[8],'height',[1,'155rpx']]])
Z([3,'reward-pop__skuPriceTag'])
Z([3,'https://p1.meituan.net/mallimgs/5288af44d7cfdc58437490147fa916f67950.png'])
Z([[9],[[8],'width',[1,'90rpx']],[[8],'height',[1,'32rpx']]])
Z([3,'activeClick'])
Z([3,'reward-pop__btn'])
Z([3,'reward-pop__btn-img'])
Z([3,'https://p1.meituan.net/mallimgs/6366d0f1b732a482ca3076c6b80cb90543643.png'])
Z([[9],[[8],'width',[1,'552rpx']],[[8],'height',[1,'90rpx']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'titleTheme']],[1,'detain']],[[7],[3,'popData']]],[[6],[[7],[3,'popData']],[3,'cancelText']]],[[6],[[6],[[7],[3,'popData']],[3,'cancelText']],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_24=true;
var x=['./asyncPackages/standardLanding/8444.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_24_1()
var l9L=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var a0L=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var eBM=_mz(z,'view',['bindtap',16,'class',1,'style',2],[],e,s,gg)
var bCM=_v()
_(eBM,bCM)
if(_oz(z,19,e,s,gg)){bCM.wxVkey=1
var xEM=_mz(z,'aebi',['class',20,'src',1,'webpConf',2],[],e,s,gg)
_(bCM,xEM)
}
else{bCM.wxVkey=2
}
var oFM=_mz(z,'view',['class',23,'style',1],[],e,s,gg)
var cHM=_mz(z,'aebi',['src',25,'webpConf',1],[],e,s,gg)
_(oFM,cHM)
var hIM=_mz(z,'aebi',['src',27,'webpConf',1],[],e,s,gg)
_(oFM,hIM)
var oJM=_mz(z,'aebi',['src',29,'webpConf',1],[],e,s,gg)
_(oFM,oJM)
var fGM=_v()
_(oFM,fGM)
if(_oz(z,31,e,s,gg)){fGM.wxVkey=1
}
fGM.wxXCkey=1
_(eBM,oFM)
var oDM=_v()
_(eBM,oDM)
if(_oz(z,32,e,s,gg)){oDM.wxVkey=1
var cKM=_v()
_(oDM,cKM)
var oLM=function(aNM,lMM,tOM,gg){
var bQM=_n('view')
_rz(z,bQM,'class',36,aNM,lMM,gg)
var oRM=_mz(z,'aebi',['class',37,'src',1,'webpConf',2],[],aNM,lMM,gg)
_(bQM,oRM)
var xSM=_mz(z,'aebi',['class',40,'src',1,'webpConf',2],[],aNM,lMM,gg)
_(bQM,xSM)
var oTM=_mz(z,'aebi',['class',43,'src',1,'webpConf',2],[],aNM,lMM,gg)
_(bQM,oTM)
_(tOM,bQM)
return tOM
}
cKM.wxXCkey=4
_2z(z,34,oLM,e,s,gg,cKM,'sku','index','skuId')
}
var fUM=_mz(z,'view',['catchtap',46,'class',1],[],e,s,gg)
var cVM=_mz(z,'aebi',['class',48,'src',1,'webpConf',2],[],e,s,gg)
_(fUM,cVM)
_(eBM,fUM)
bCM.wxXCkey=1
bCM.wxXCkey=3
oDM.wxXCkey=1
oDM.wxXCkey=3
_(a0L,eBM)
var tAM=_v()
_(a0L,tAM)
if(_oz(z,51,e,s,gg)){tAM.wxVkey=1
}
tAM.wxXCkey=1
_(l9L,a0L)
_(r,l9L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8444.wxml'] = [$gwx43_XC_24, './asyncPackages/standardLanding/8444.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8444.wxml'] = $gwx43_XC_24( './asyncPackages/standardLanding/8444.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/8444";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/8444.js";define("asyncPackages/standardLanding/8444.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(require("./88c9.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/8444.js'});require("asyncPackages/standardLanding/8444.js");$gwx43_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_25 || [];
function gz$gwx43_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPop']])
Z([1,true])
Z(z[1])
Z(z[0])
Z([3,'center'])
Z([1,100])
Z([3,'popMv'])
Z([3,'pop-content-container'])
Z([3,'closePop'])
Z([3,'count-down-pop'])
Z([[6],[[7],[3,'popData']],[3,'endTime']])
Z([3,'normal-count-down'])
Z([3,'handleClose'])
Z([3,'clost-btn'])
Z(z[1])
Z([3,'https://p0.meituan.net/travelcube/cf2aa2970b91cae6eda857edac7f6123629.png'])
Z([[9],[[8],'width',[1,'30rpx']],[[8],'height',[1,'30rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_25=true;
var x=['./asyncPackages/standardLanding/8a2e.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_25_1()
var oXM=_v()
_(r,oXM)
if(_oz(z,0,e,s,gg)){oXM.wxVkey=1
var cYM=_mz(z,'gadc',['isCatchTouchMove',1,'lockScroll',1,'show',2,'type',3,'zIndex',4],[],e,s,gg)
var oZM=_mz(z,'gfdd',['noData',-1,'bind:mvReport',6],[],e,s,gg)
var l1M=_n('view')
_rz(z,l1M,'class',7,e,s,gg)
var a2M=_mz(z,'ejff',['bindcountEnd',8,'customerClassWrap',1,'endTime',2,'scene',3],[],e,s,gg)
_(l1M,a2M)
var t3M=_mz(z,'aebi',['bind:tap',12,'class',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(l1M,t3M)
_(oZM,l1M)
_(cYM,oZM)
_(oXM,cYM)
}
oXM.wxXCkey=1
oXM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8a2e.wxml'] = [$gwx43_XC_25, './asyncPackages/standardLanding/8a2e.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8a2e.wxml'] = $gwx43_XC_25( './asyncPackages/standardLanding/8a2e.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/8a2e";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/8a2e.js";define("asyncPackages/standardLanding/8a2e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,t=o().yx_req("./5c4b.js"),l=o().yx_req("./b8a1.js")(e),n=o();l({properties:{popData:{type:Object,value:{title:"",subTitle:"",endTime:0}}},data:{showPop:!0},methods:{handleClose:function(){var o;null==n||null==(o=n.$lxLog)||o.mc("b_youxuan_2lickzcl_mc"),this.closePop()},handleConfirm:function(){var o;null==n||null==(o=n.$lxLog)||o.mc("b_youxuan_0kfwy9ma_mc"),this.closePop()},popMv:function(){var o;null==n||null==(o=n.$lxLog)||o.mv("b_youxuan_80mkfeok_mv")},closePop:function(){this.setData({showPop:!1}),this.triggerEvent("popupAction",{type:t.PopupFlowAction.Finish})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/8a2e.js'});require("asyncPackages/standardLanding/8a2e.js");$gwx43_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_26 || [];
function gz$gwx43_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'margin-top:94rpx;'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([a,[3,'avatar-item '],[[2,'+'],[1,'item-'],[[7],[3,'index']]]])
Z([3,'border-radius: 50%; border: 4rpx solid #fff'])
Z(z[2])
Z([[7],[3,'item']])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDeadLineTime']])
Z(z[5])
Z([3,'pre-payment-popup'])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([a,[3,'sku-img-big '],z[18][2]])
Z([3,'border-radius: 6rpx;'])
Z(z[2])
Z([[6],[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuPic']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'120rpx']],[[8],'height',[1,'120rpx']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'scroll-view'])
Z(z[2])
Z(z[2])
Z([3,'item'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'scroll-img'])
Z([3,'border-radius: 8rpx;'])
Z(z[2])
Z([[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_26=true;
var x=['./asyncPackages/standardLanding/8ec3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_26_1()
var b5M=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var o6M=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var f9M=_v()
_(o6M,f9M)
var c0M=function(oBN,hAN,cCN,gg){
var lEN=_v()
_(cCN,lEN)
if(_oz(z,17,oBN,hAN,gg)){lEN.wxVkey=1
var aFN=_mz(z,'aebi',['class',18,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],oBN,hAN,gg)
_(lEN,aFN)
}
lEN.wxXCkey=1
lEN.wxXCkey=3
return cCN
}
f9M.wxXCkey=4
_2z(z,16,c0M,e,s,gg,f9M,'item','index','')
var tGN=_mz(z,'ceic',['endTime',23,'isUseEndSeconds',1,'scene',2],[],e,s,gg)
_(o6M,tGN)
var x7M=_v()
_(o6M,x7M)
if(_oz(z,26,e,s,gg)){x7M.wxVkey=1
var eHN=_mz(z,'aebi',['class',27,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(x7M,eHN)
}
var o8M=_v()
_(o6M,o8M)
if(_oz(z,32,e,s,gg)){o8M.wxVkey=1
var bIN=_mz(z,'scroll-view',['class',33,'scrollWithAnimation',1,'scrollX',2],[],e,s,gg)
var oJN=_v()
_(bIN,oJN)
var xKN=function(fMN,oLN,cNN,gg){
var oPN=_mz(z,'aebi',['class',38,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],fMN,oLN,gg)
_(cNN,oPN)
return cNN
}
oJN.wxXCkey=4
_2z(z,37,xKN,e,s,gg,oJN,'item','index','')
_(o8M,bIN)
}
x7M.wxXCkey=1
x7M.wxXCkey=3
o8M.wxXCkey=1
o8M.wxXCkey=3
_(b5M,o6M)
_(r,b5M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/8ec3.wxml'] = [$gwx43_XC_26, './asyncPackages/standardLanding/8ec3.wxml'];else __wxAppCode__['asyncPackages/standardLanding/8ec3.wxml'] = $gwx43_XC_26( './asyncPackages/standardLanding/8ec3.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/8ec3";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/8ec3.js";define("asyncPackages/standardLanding/8ec3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(t)(new function(){this.methods={popFinish:function(){this.triggerEvent("popFinish"),this.setData({show:!1})},activeClick:function(){this.triggerEvent("activeClick")}},this.properties={show:{type:Boolean},popData:{type:Object}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/8ec3.js'});require("asyncPackages/standardLanding/8ec3.js");$gwx43_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_27 || [];
function gz$gwx43_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:-96rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[2])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'newCustomerBackVersion']],[1,'V2']])
Z([3,'activeClick'])
Z([3,'base-pop rookie-back'])
Z([3,'margin:-10rpx 0 -10rpx 0'])
Z([3,'bg-image'])
Z(z[2])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'backgroundImage']]])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'803rpx']]])
Z([[6],[[7],[3,'popData']],[3,'endTime']])
Z([1,'transparent'])
Z([3,'onCouponCountDown'])
Z([3,'count-down'])
Z(z[22])
Z(z[5])
Z([3,'new-custom'])
Z([1,'#F20000'])
Z([[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,1]])
Z(z[23])
Z([3,'cd-dot'])
Z([3,'cd-num'])
Z([3,'cd-outter'])
Z(z[30])
Z(z[5])
Z(z[28])
Z([3,'pop-content'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z(z[15])
Z([3,'pop-sku'])
Z([[7],[3,'index']])
Z(z[2])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'sku-image'])
Z(z[2])
Z([[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']])
Z([3,'border-radius: 10rpx'])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([[6],[[7],[3,'item']],[3,'skuProfitTag']])
Z([3,'sku-promotion'])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'iconUrl']])
Z([3,'sku-image-icon'])
Z(z[2])
Z(z[53])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']])
Z([3,'pop-user-info'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z(z[60])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'pop-user-head-image'])
Z(z[2])
Z([[7],[3,'item']])
Z([a,[3,'z-index:'],[[2,'-'],[1,5],[[7],[3,'index']]]])
Z([[7],[3,'img38']])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']])
Z([3,'onTap'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'openbtns']],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]]],[1,'container addTop'],[1,'container']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,''],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]],[1,'fade'],[1,'fades']]])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'0a9bff5b9fa1f2ac19b7445af653ddf914494']],[1,1]]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'730rpx']]])
Z([3,'newBgLoad'])
Z([[2,'?:'],[[7],[3,'openbtns']],[1,'top-image fade-image'],[1,'top-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'624fef57acad0d8a1a82165620c7e7af33501']],[1,1]]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'553rpx']]])
Z([[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']])
Z(z[74])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'see'],[1,'base-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'3810d2bad83132d013d92f40c4bfe0fc13287']],[1,1]]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'574rpx']]])
Z(z[74])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'whitehid'],[1,'white-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'e7da4d7ab9185082b2c39ff27d6121702163']]])
Z([[9],[[8],'width',[1,'526rpx']],[[8],'height',[1,'566rpx']]])
Z([[7],[3,'openbtns']])
Z([3,'robbtnClick'])
Z([3,'btn-image'])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'5f50f04a80ad06fbf294e907d4e9cda68861']],[1,1]]])
Z([[9],[[8],'width',[1,'422rpx']],[[8],'height',[1,'98rpx']]])
Z([3,'finger-image'])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'325cca4f5c69e95d31753ab0bdd1bfef2935']]])
Z([[9],[[8],'width',[1,'95rpx']],[[8],'height',[1,'95rpx']]])
Z([3,'circle-image'])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'fed04a7c964a1439806a81454e5b2c16479']]])
Z([[9],[[8],'width',[1,'40rpx']],[[8],'height',[1,'40rpx']]])
Z([3,'handleAnimationend'])
Z([3,'openclick'])
Z(z[74])
Z([[2,'?:'],[[7],[3,'openbtns']],[1,'open-image fade-image-btn'],[1,'open-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[[5],[1,'4a44191dcc9c48710e3ad0826e298fef14158']],[1,1]]])
Z([[9],[[8],'width',[1,'256rpx']],[[8],'height',[1,'256rpx']]])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'see'],[1,'bottom-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'2394cb1faed2392b7f47de064148e93725845']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'300rpx']]])
Z([[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z(z[74])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'see'],[1,'Nobase-image']])
Z([[12],[[6],[[7],[3,'tools']],[3,'image']],[[5],[1,'a2372b92fed63d9739bd0ce4fa2a49fa7017']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'431rpx']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'openbtns']]],[[7],[3,'loaded']]],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'openbtns']]],[[7],[3,'loaded']]],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openbtns']],[[7],[3,'loaded']]],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]])
Z(z[39])
Z([3,'images'])
Z(z[48])
Z([3,'border-radius: 12rpx'])
Z([[9],[[8],'width',[1,'136rpx']],[[8],'height',[1,'136rpx']]])
Z([[2,'?:'],[[2,'!'],[[7],[3,'openbtns']]],[1,'whitehid'],[1,'NOwhite-image']])
Z(z[107])
Z(z[74])
Z(z[85])
Z(z[86])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openbtns']],[[7],[3,'loaded']]],[[2,'!'],[[6],[[7],[3,'popData']],[3,'newCustomerBackAmount']]]])
Z(z[39])
Z([3,'NOimage'])
Z(z[48])
Z(z[118])
Z(z[119])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_27=true;
var x=['./asyncPackages/standardLanding/9b1b.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_27_1()
var oRN=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,14,e,s,gg)){lSN.wxVkey=1
var aTN=_mz(z,'view',['bind:tap',15,'class',1,'style',2],[],e,s,gg)
var bWN=_mz(z,'aebi',['class',18,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(aTN,bWN)
var tUN=_v()
_(aTN,tUN)
if(_oz(z,22,e,s,gg)){tUN.wxVkey=1
var oXN=_mz(z,'ejff',['backGroudColor',23,'bind:countEnd',1,'class',2,'endTime',3,'isUseEndSeconds',4,'scene',5,'textColor',6],[],e,s,gg)
_(tUN,oXN)
}
var eVN=_v()
_(aTN,eVN)
if(_oz(z,30,e,s,gg)){eVN.wxVkey=1
var xYN=_mz(z,'ejff',['backGroudColor',31,'customerClassDot',1,'customerClassNum',2,'customerClassWrap',3,'endTime',4,'isUseEndSeconds',5,'scene',6],[],e,s,gg)
_(eVN,xYN)
}
var oZN=_n('view')
_rz(z,oZN,'class',38,e,s,gg)
var f1N=_v()
_(oZN,f1N)
var c2N=function(o4N,h3N,c5N,gg){
var l7N=_mz(z,'view',['catch:tap',41,'class',1,'data-index',2,'data-sku',3],[],o4N,h3N,gg)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,45,o4N,h3N,gg)){a8N.wxVkey=1
var e0N=_mz(z,'aebi',['class',46,'isBlockImg',1,'src',2,'styleStr',3,'webpConf',4],[],o4N,h3N,gg)
_(a8N,e0N)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,51,o4N,h3N,gg)){t9N.wxVkey=1
var bAO=_n('view')
_rz(z,bAO,'class',52,o4N,h3N,gg)
var oBO=_v()
_(bAO,oBO)
if(_oz(z,53,o4N,h3N,gg)){oBO.wxVkey=1
var oDO=_mz(z,'aebi',['class',54,'isBlockImg',1,'src',2,'webpConf',3],[],o4N,h3N,gg)
_(oBO,oDO)
}
var xCO=_v()
_(bAO,xCO)
if(_oz(z,58,o4N,h3N,gg)){xCO.wxVkey=1
}
oBO.wxXCkey=1
oBO.wxXCkey=3
xCO.wxXCkey=1
_(t9N,bAO)
}
t9N.wxXCkey=1
t9N.wxXCkey=3
}
a8N.wxXCkey=1
a8N.wxXCkey=3
_(c5N,l7N)
return c5N
}
f1N.wxXCkey=4
_2z(z,39,c2N,e,s,gg,f1N,'item','index','skuId')
var fEO=_n('view')
_rz(z,fEO,'class',59,e,s,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,60,e,s,gg)){cFO.wxVkey=1
var oHO=_v()
_(cFO,oHO)
var cIO=function(lKO,oJO,aLO,gg){
var eNO=_v()
_(aLO,eNO)
if(_oz(z,62,lKO,oJO,gg)){eNO.wxVkey=1
var bOO=_mz(z,'aebi',['class',63,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],lKO,oJO,gg)
_(eNO,bOO)
}
eNO.wxXCkey=1
eNO.wxXCkey=3
return aLO
}
oHO.wxXCkey=4
_2z(z,61,cIO,e,s,gg,oHO,'item','index','')
}
var hGO=_v()
_(fEO,hGO)
if(_oz(z,68,e,s,gg)){hGO.wxVkey=1
}
cFO.wxXCkey=1
cFO.wxXCkey=3
hGO.wxXCkey=1
_(oZN,fEO)
_(aTN,oZN)
tUN.wxXCkey=1
tUN.wxXCkey=3
eVN.wxXCkey=1
eVN.wxXCkey=3
_(lSN,aTN)
}
else{lSN.wxVkey=2
var oPO=_n('view')
_rz(z,oPO,'bind:tap',69,e,s,gg)
var xQO=_n('view')
_rz(z,xQO,'class',70,e,s,gg)
var oXO=_mz(z,'aebi',['class',71,'src',1,'webpConf',2],[],e,s,gg)
_(xQO,oXO)
var lYO=_mz(z,'aebi',['bindload',74,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(xQO,lYO)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,78,e,s,gg)){oRO.wxVkey=1
var aZO=_n('view')
var t1O=_mz(z,'aebi',['bindload',79,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(aZO,t1O)
var e2O=_mz(z,'aebi',['bindload',83,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(aZO,e2O)
_(oRO,aZO)
}
var fSO=_v()
_(xQO,fSO)
if(_oz(z,87,e,s,gg)){fSO.wxVkey=1
var b3O=_n('view')
var o4O=_mz(z,'aebi',['bind:tap',88,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(b3O,o4O)
var x5O=_mz(z,'aebi',['class',92,'src',1,'webpConf',2],[],e,s,gg)
_(b3O,x5O)
var o6O=_mz(z,'aebi',['class',95,'src',1,'webpConf',2],[],e,s,gg)
_(b3O,o6O)
_(fSO,b3O)
}
var f7O=_mz(z,'aebi',['bind:animationend',98,'bind:tap',1,'bindload',2,'class',3,'src',4,'webpConf',5],[],e,s,gg)
_(xQO,f7O)
var c8O=_mz(z,'aebi',['class',104,'src',1,'webpConf',2],[],e,s,gg)
_(xQO,c8O)
var cTO=_v()
_(xQO,cTO)
if(_oz(z,107,e,s,gg)){cTO.wxVkey=1
var h9O=_mz(z,'aebi',['bindload',108,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(cTO,h9O)
}
var hUO=_v()
_(xQO,hUO)
if(_oz(z,112,e,s,gg)){hUO.wxVkey=1
}
var oVO=_v()
_(xQO,oVO)
if(_oz(z,113,e,s,gg)){oVO.wxVkey=1
}
var cWO=_v()
_(xQO,cWO)
if(_oz(z,114,e,s,gg)){cWO.wxVkey=1
var o0O=_v()
_(cWO,o0O)
var cAP=function(lCP,oBP,aDP,gg){
var eFP=_mz(z,'aebi',['class',116,'src',1,'styleStr',2,'webpConf',3],[],lCP,oBP,gg)
_(aDP,eFP)
return aDP
}
o0O.wxXCkey=4
_2z(z,115,cAP,e,s,gg,o0O,'item','index','')
}
var bGP=_n('view')
_rz(z,bGP,'class',120,e,s,gg)
var oHP=_v()
_(bGP,oHP)
if(_oz(z,121,e,s,gg)){oHP.wxVkey=1
var oJP=_mz(z,'aebi',['bindload',122,'src',1,'webpConf',2],[],e,s,gg)
_(oHP,oJP)
}
var xIP=_v()
_(bGP,xIP)
if(_oz(z,125,e,s,gg)){xIP.wxVkey=1
var fKP=_v()
_(xIP,fKP)
var cLP=function(oNP,hMP,cOP,gg){
var lQP=_mz(z,'aebi',['class',127,'src',1,'styleStr',2,'webpConf',3],[],oNP,hMP,gg)
_(cOP,lQP)
return cOP
}
fKP.wxXCkey=4
_2z(z,126,cLP,e,s,gg,fKP,'item','index','')
}
oHP.wxXCkey=1
oHP.wxXCkey=3
xIP.wxXCkey=1
xIP.wxXCkey=3
_(xQO,bGP)
oRO.wxXCkey=1
oRO.wxXCkey=3
fSO.wxXCkey=1
fSO.wxXCkey=3
cTO.wxXCkey=1
cTO.wxXCkey=3
hUO.wxXCkey=1
oVO.wxXCkey=1
cWO.wxXCkey=1
cWO.wxXCkey=3
_(oPO,xQO)
_(lSN,oPO)
}
lSN.wxXCkey=1
lSN.wxXCkey=3
lSN.wxXCkey=3
_(r,oRN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9b1b.wxml'] = [$gwx43_XC_27, './asyncPackages/standardLanding/9b1b.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9b1b.wxml'] = $gwx43_XC_27( './asyncPackages/standardLanding/9b1b.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/9b1b";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/9b1b.js";define("asyncPackages/standardLanding/9b1b.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./1838.js"),p=e(t().yx_req("./8e21.js")),o=require("./d61a.js"),i=e(require("./b03e.js")),n=e(require("./2014.js")),a=t(),u={button_name:"立即领取",long_activity_type:"-999",popup_id:"-999",popup_type:"-999",resource_id:"-999",resource_name:"-999"};(0,n.default)({data:{img38:{width:"38rpx",height:"38rpx"},openbtns:!1,loaded:!1},methods:{handleAnimationend:function(){this.openbtns||this.setData({openbtns:!0}),null==a||a.$lxLog.mv("b_youxuan_zas2hkcp_mv",u)},observerDy:function(t){var e;this.dyProps=t,this.popData=(0,p.default)({backgroundImage:"https://img.meituan.net/groceryapi/2dcdea28f29311a8ea02da7ae56fb000538919.png"},t.popData,{btnText:"立即抢购",isShare:!1,activityName:"rookieBack",isRookieBack:!0}),this.popupIndex=t.popupIndex,this.triggerEvent("popupAction",{type:o.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{sub_title:(null==(e=this.popData)?void 0:e.newCustomerBackAmount)||"0"}}}),this.setData({popData:this.popData})},activeClick:function(t){var e,p,n,a,u=null==(e=t.currentTarget)||null==(p=e.dataset)?void 0:p.index,s=null==(n=t.currentTarget)||null==(a=n.dataset)?void 0:a.sku;(0,o.dispatchAction)(this,i.default,o.PopupFlowAction.ActiveClick,{i:u,tag:s})},popFinish:function(){var t=this;this.triggerEvent("popupAction",{type:o.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:o.PopupFlowAction.Finish})}}})},openclick:function(){this.setData({openbtns:!0}),null==a||a.$lxLog.mv("b_youxuan_zas2hkcp_mv",u)},newBgLoad:function(){this.setData({loaded:!0})},robbtnClick:function(){null==a||a.$lxLog.mc("b_youxuan_zas2hkcp_mc",u),this.triggerEvent("popupAction",{type:o.PopupFlowAction.Jump,ext:{url:this.popData.jumpUrl}})},onTap:function(){var t;this.triggerEvent("popupAction",{type:o.PopupFlowAction.ActiveClick,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{sub_title:(null==(t=this.popData)?void 0:t.newCustomerBackAmount)||"0"}}})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/9b1b.js'});require("asyncPackages/standardLanding/9b1b.js");$gwx43_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_28 || [];
function gz$gwx43_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'finish'])
Z([3,'top: -76rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z([[2,'!'],[[7],[3,'isRotaryLight']]])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'bg'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/travelcube/3b3079d643c74121868e382dd4301a9356877.png']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'870rpx']]])
Z([a,[3,'lights '],[[2,'?:'],[[7],[3,'isRotaryLight']],[1,'rotary-light1'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/2ae6a020f459c12f2cea73ba1a9b6db817042.png'])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'440rpx']]])
Z([a,z[18][1],[[2,'?:'],[[7],[3,'isRotaryLight']],[1,'rotary-light2'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/9109f4ee6a63dc8d1919dd9d1c1df0d217461.png'])
Z(z[20])
Z([3,'lotteryEnd'])
Z([a,[3,'rotary '],[[2,'?:'],[[7],[3,'isRotary']],[[2,'?:'],[[7],[3,'rotaryResult']],[1,'pop-rotary-success'],[1,'pop-rotary-failure']],[1,'']]])
Z([3,'rotary-bg'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'rotaryBg']],[1,'https://p0.meituan.net/travelcube/f1779adca88fb7b912877e7b0d2c146435809.png']])
Z([[9],[[8],'width',[1,'516rpx']],[[8],'height',[1,'516rpx']]])
Z([[6],[[7],[3,'popData']],[3,'rotaryPart']])
Z([3,'index'])
Z([[10],[[7],[3,'item']]])
Z([[6],[[7],[3,'popData']],[3,'template']])
Z([3,'countdownEnd'])
Z([3,'countdown'])
Z([3,'display: inline'])
Z([3,'lottery'])
Z([a,[3,'pointer '],[[2,'?:'],[[7],[3,'isRotary']],[1,''],[1,'rotary-pointer']]])
Z([3,'https://p0.meituan.net/travelcube/7c0d1dad0fe3702f5e8abbf63e7d1fbe23845.png'])
Z([[9],[[8],'width',[1,'162rpx']],[[8],'height',[1,'215rpx']]])
Z([3,'normal'])
Z([[7],[3,'num']])
Z([3,'fullReturn'])
Z([a,[3,'fullReturn '],[[2,'?:'],[[7],[3,'num']],[1,'fullReturn-num'],[1,'']]])
Z(z[41])
Z([3,'fullReturn-tips'])
Z([3,'https://p0.meituan.net/travelcube/348f67adb35ec80873d1f768f72e945d6267.png'])
Z([[9],[[8],'width',[1,'51rpx']],[[8],'height',[1,'30rpx']]])
Z([[9],[[8],'num',[[7],[3,'num']]],[[8],'text',[[7],[3,'text']]]])
Z(z[40])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_28=true;
var x=['./asyncPackages/standardLanding/9d3e.wxml'];d_[x[0]]={}
d_[x[0]]["normal"]=function(e,s,r,gg){
var z=gz$gwx43_XC_28_1()
var b=x[0]+':normal'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/9d3e.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,41,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["fullReturn"]=function(e,s,r,gg){
var z=gz$gwx43_XC_28_1()
var b=x[0]+':fullReturn'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/9d3e.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',43,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,44,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'aebi',['class',45,'src',1,'webpConf',2],[],e,s,gg)
_(xC,oD)
}
var fE=_v()
_(oB,fE)
var cF=_oz(z,49,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],1,2149)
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
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_28_1()
var tSP=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var eTP=_n('view')
_rz(z,eTP,'class',14,e,s,gg)
var bUP=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(eTP,bUP)
var oVP=_mz(z,'aebi',['class',18,'src',1,'webpConf',2],[],e,s,gg)
_(eTP,oVP)
var xWP=_mz(z,'aebi',['class',21,'src',1,'webpConf',2],[],e,s,gg)
_(eTP,xWP)
var oXP=_mz(z,'view',['bind:animationend',24,'class',1],[],e,s,gg)
var fYP=_mz(z,'aebi',['class',26,'src',1,'webpConf',2],[],e,s,gg)
_(oXP,fYP)
var cZP=_v()
_(oXP,cZP)
var h1P=function(c3P,o2P,o4P,gg){
var a6P=_v()
_(o4P,a6P)
var t7P=_oz(z,32,c3P,o2P,gg)
var e8P=_gd(x[0],t7P,e_,d_)
if(e8P){
var b9P=_1z(z,31,c3P,o2P,gg) || {}
var cur_globalf=gg.f
a6P.wxXCkey=3
e8P(b9P,b9P,a6P,gg)
gg.f=cur_globalf
}
else _w(t7P,x[0],1,1346)
return o4P
}
cZP.wxXCkey=2
_2z(z,29,h1P,e,s,gg,cZP,'item','index','index')
_(eTP,oXP)
var o0P=_mz(z,'geib',['bindcountdownEnd',33,'id',1,'style',2],[],e,s,gg)
_(eTP,o0P)
var xAQ=_mz(z,'aebi',['bindtap',36,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(eTP,xAQ)
_(tSP,eTP)
_(r,tSP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9d3e.wxml'] = [$gwx43_XC_28, './asyncPackages/standardLanding/9d3e.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9d3e.wxml'] = $gwx43_XC_28( './asyncPackages/standardLanding/9d3e.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/9d3e";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/9d3e.js";define("asyncPackages/standardLanding/9d3e.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./7ad3.js"),r=t().yx_req("./1838.js")(t().yx_req("./9af8.js")),a=t().yx_req("./15e3.js"),i=t().yx_req("./2ed2.js"),n="PROMOTION_GROWTH_BOOTH";(0,a.popup)({data:{isRotary:!1,rotaryResult:!1,isRotaryLight:!1,countdown:5},lifetimes:{detached:function(){this.clearTimer()}},methods:{lottery:function(){var t=this;return(0,r.default)(e.mark((function r(){var a,o,s;return e.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.loading){e.next=2;break}return e.abrupt("return");case 2:if(i.log.info(n,"开始抽奖"),t.loading=!0,t.mc(),null==(a=t.selectComponent("#countdown"))||a.clearTimer(),t.clearTimer(),!t.data.isRotary){e.next=9;break}return e.abrupt("return");case 9:return o=t.data.popData.handleLottery,e.next=12,o();case 12:s=e.sent,i.log.info(n,"抽奖结果",s),t.loading=!1,t.setData({isRotary:!0,isRotaryLight:!0,rotaryResult:s});case 16:case"end":return e.stop()}}),r)})))()},lotteryEnd:function(){var t=this;this.setData({isRotary:!0,isRotaryLight:!1}),this.timer=setTimeout((function(){t.data.rotaryResult&&t.triggerEvent("handler",{rotaryResult:t.data.rotaryResult})}),1e3)},countdownEnd:function(){this.lottery()},clearTimer:function(){this.timer&&clearTimeout(this.timer)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/9d3e.js'});require("asyncPackages/standardLanding/9d3e.js");$gwx43_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_29 || [];
function gz$gwx43_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'callSubScribe'])
Z(z[0])
Z([3,'popFinish'])
Z([3,'\x27\x27'])
Z([1,true])
Z(z[3])
Z([3,'#fff'])
Z([1,false])
Z(z[7])
Z(z[4])
Z(z[4])
Z(z[3])
Z([[7],[3,'show']])
Z(z[4])
Z([3,'center'])
Z([3,'100'])
Z([3,'popClick'])
Z([3,'pop-content'])
Z([[6],[[7],[3,'imgConfig']],[3,'url']])
Z([3,'imageLoad'])
Z([3,'render-image'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z(z[4])
Z([3,'transparent'])
Z(z[18])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[8],'width',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'width']],[1,0]],[1,'rpx']]],[[8],'height',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'height']],[1,0]],[1,'rpx']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_29=true;
var x=['./asyncPackages/standardLanding/9e66.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_29_1()
var fCQ=_mz(z,'agde',['bind:clickclose',0,'bind:clickmask',1,'bindclose',1,'closeBtnStyle',2,'closeOnClickMask',3,'containerStyle',4,'customIpxBarColor',5,'isCatchTouchMove',6,'isFullScreen',7,'isShowIpxBar',8,'mask',9,'maskStyle',10,'show',11,'showCloseButton',12,'type',13,'zIndex',14],[],e,s,gg)
var cDQ=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var hEQ=_v()
_(cDQ,hEQ)
if(_oz(z,18,e,s,gg)){hEQ.wxVkey=1
var oFQ=_mz(z,'aebi',['bindload',19,'class',1,'customPlaceholder',2,'isBlockImg',3,'pbgColor',4,'src',5,'style',6,'webpConf',7],[],e,s,gg)
_(hEQ,oFQ)
}
hEQ.wxXCkey=1
hEQ.wxXCkey=3
_(fCQ,cDQ)
_(r,fCQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/9e66.wxml'] = [$gwx43_XC_29, './asyncPackages/standardLanding/9e66.wxml'];else __wxAppCode__['asyncPackages/standardLanding/9e66.wxml'] = $gwx43_XC_29( './asyncPackages/standardLanding/9e66.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/9e66";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/9e66.js";define("asyncPackages/standardLanding/9e66.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p=require("./_api.js").qw.getApp,t=p().yx_req("./7ad3.js"),i=p().yx_req("./1838.js"),e=i(p().yx_req("./9af8.js")),o=require("./d61a.js"),n=p().yx_req("./b1d6.js");(0,i(require("./2014.js")).default)({data:{imgConfig:{size:{width:640,height:790}}},methods:{observerDy:function(p){var t=p.popData,i=this.data.imgConfig;this.popData=p.popData,this.popupIndex=p.popupIndex,t.bgPic?(this.triggerEvent("popupAction",{type:o.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:1,module_index_id:this.popupIndex,index_id:-999}}}),this.setData({show:!0,"imgConfig.url":t.bgPic,popupHeight:(0,n.rpx2px)(i.size.height),popupWidth:(0,n.rpx2px)(i.size.width),lastSeconds:t.lastSeconds})):this.popFinish()},popClick:function(p){var i=this;return(0,e.default)(t.mark((function e(){var n,a;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i.triggerEvent("popupAction",{type:o.PopupFlowAction.ActiveClick,ext:{action:function(){if(i.popupIndex<i.popData.maxLength)i.triggerEvent("popupAction",{type:o.PopupFlowAction.Next});else{var p,t,e=((null==(p=i.data)||null==(t=p.dyProps)?void 0:t.popData)||{}).jumpUrl;e?i.triggerEvent("popupAction",{type:o.PopupFlowAction.Jump,ext:{url:e}}):i.popFinish()}},from:(null==(n=p.target)||null==(a=n.dataset)?void 0:a.from)||"",lxData:{popup_type:1,module_index_id:i.popupIndex,index_id:-999}}});case 1:case"end":return t.stop()}}),e)})))()},popFinish:function(){var p=this;this.triggerEvent("popupAction",{type:o.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:o.PopupFlowAction.Finish})}}})},imageLoad:function(p){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/9e66.js'});require("asyncPackages/standardLanding/9e66.js");$gwx43_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_30 || [];
function gz$gwx43_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'\x27\x27'])
Z([1,true])
Z(z[1])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[1])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[6],[[7],[3,'imgConfig']],[3,'url']])
Z([3,'imageLoad'])
Z([3,'popClick'])
Z([3,'render-image'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z(z[2])
Z([3,'transparent'])
Z(z[14])
Z([a,[3,'transform: translateX('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'x']],[1,0]],[3,'rpx) translateY('],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'position']],[3,'y']],[1,0]],[3,'rpx);']])
Z([[9],[[8],'width',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'width']],[1,0]],[1,'rpx']]],[[8],'height',[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'imgConfig']],[3,'size']],[3,'height']],[1,0]],[1,'rpx']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_30=true;
var x=['./asyncPackages/standardLanding/a1f2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_30_1()
var oHQ=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,14,e,s,gg)){lIQ.wxVkey=1
var aJQ=_mz(z,'aebi',['bindload',15,'bindtap',1,'class',2,'customPlaceholder',3,'isBlockImg',4,'pbgColor',5,'src',6,'style',7,'webpConf',8],[],e,s,gg)
_(lIQ,aJQ)
}
lIQ.wxXCkey=1
lIQ.wxXCkey=3
_(r,oHQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/a1f2.wxml'] = [$gwx43_XC_30, './asyncPackages/standardLanding/a1f2.wxml'];else __wxAppCode__['asyncPackages/standardLanding/a1f2.wxml'] = $gwx43_XC_30( './asyncPackages/standardLanding/a1f2.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/a1f2";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/a1f2.js";define("asyncPackages/standardLanding/a1f2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,p=t().yx_req("./1838.js"),i=require("./d61a.js"),o=t().yx_req("./b1d6.js");(0,p(require("./2014.js")).default)({data:{imgConfig:{size:{width:624,height:551},position:{x:0,y:48}},viewConfig:{size:{width:624,height:551},position:{x:0,y:48}}},methods:{observerDy:function(t){var p=t.popData,e=t.popupIndex;this.popData=p,this.popupIndex=e;var n=this.data.viewConfig;p.bgPic?(this.triggerEvent("popupAction",{type:i.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:"早截单-0",module_index_id:this.popupIndex,index_id:-999}}}),this.setData({show:!0,"imgConfig.url":p.bgPic,popupHeight:(0,o.rpx2px)(n.size.height),popupWidth:(0,o.rpx2px)(n.size.width)})):this.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},popClick:function(t){var p,o,e=this;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){var t,p,o=((null==(t=e.data)||null==(p=t.dyProps)?void 0:p.popData)||{}).jumpUrl;o?e.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:o||"igrocery://www.grocery.com/centBuy"}}):e.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},from:(null==(p=t.target)||null==(o=p.dataset)?void 0:o.from)||"",lxData:{popup_type:"早截单-0",module_index_id:this.popupIndex,index_id:-999}}})},imageLoad:function(t){},popFinish:function(t){var p=this;this.setData({show:!1},(function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}))}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/a1f2.js'});require("asyncPackages/standardLanding/a1f2.js");$gwx43_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_31 || [];
function gz$gwx43_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'690rpx']]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_31=true;
var x=['./asyncPackages/standardLanding/a365.wxml','./7461.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_31_1()
var eLQ=e_[x[0]].i
_ai(eLQ,x[1],e_,x[0],1,1)
var bMQ=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var oNQ=_n('view')
_rz(z,oNQ,'class',5,e,s,gg)
var xOQ=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(oNQ,xOQ)
var oPQ=_v()
_(oNQ,oPQ)
var fQQ=function(hSQ,cRQ,oTQ,gg){
var oVQ=_v()
_(oTQ,oVQ)
var lWQ=_oz(z,12,hSQ,cRQ,gg)
var aXQ=_gd(x[0],lWQ,e_,d_)
if(aXQ){
var tYQ=_1z(z,11,hSQ,cRQ,gg) || {}
var cur_globalf=gg.f
oVQ.wxXCkey=3
aXQ(tYQ,tYQ,oVQ,gg)
gg.f=cur_globalf
}
else _w(lWQ,x[0],1,488)
return oTQ
}
oPQ.wxXCkey=2
_2z(z,10,fQQ,e,s,gg,oPQ,'item','index','')
_(bMQ,oNQ)
_(r,bMQ)
eLQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/a365.wxml'] = [$gwx43_XC_31, './asyncPackages/standardLanding/a365.wxml'];else __wxAppCode__['asyncPackages/standardLanding/a365.wxml'] = $gwx43_XC_31( './asyncPackages/standardLanding/a365.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/a365";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/a365.js";define("asyncPackages/standardLanding/a365.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p=require("./_api.js").qw.getApp,t=p().yx_req("./1838.js"),e=t(p().yx_req("./8e21.js")),o=require("./1e23.js"),i=require("./d61a.js");(0,t(require("./2014.js")).default)({data:{popContentStyle:""},methods:{observerDy:function(p){p.popData=(0,e.default)({ext:{picModuleType:2}},p.popData),this.popData=p.popData,this.popupIndex=p.popupIndex,this.popData&&this.popData.bgPic&&this.popData.skuBaseList?(this.setData({show:!0,popData:this.popData}),this.triggerEvent("popupAction",{type:i.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:0}}})):this.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},activeClick:function(p){var t,e,a=this,n=p.currentTarget.dataset.idx,u=void 0===n?-999:n;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){if(a.popupIndex<a.popData.maxLength)a.triggerEvent("popupAction",{type:i.PopupFlowAction.Next});else if(a.popData.jumpUrl){var p=(0,o.parseJumpUrl)(a.popData);a.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:p}})}else a.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},from:(null==(t=p.target)||null==(e=t.dataset)?void 0:e.from)||"",lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:u}}})},closePop:function(){var p=this;this.setData({show:!1},(function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}))},onSkuImgLoad:function(){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/a365.js'});require("asyncPackages/standardLanding/a365.js");$gwx43_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_32 || [];
function gz$gwx43_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z(z[2])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-pop'])
Z([3,'draw-pop__bg'])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/mallimgs/cdf3e6e629b2e6e497e7e2d4cf348303574810.png']])
Z([[9],[[8],'width',[1,'690rpx']],[[8],'height',[1,'1023rpx']]])
Z([3,'item'])
Z([[7],[3,'drawData']])
Z([3,'index'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isbtn']]])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'faceimg']],[1,'width: 78rpx;height: 78rpx;'],[1,'width: 76rpx;height: 82rpx;']])
Z([[9],[[8],'width',[1,'78rpx']],[[8],'height',[1,'78rpx']]])
Z([3,'draw'])
Z([3,'draw-opt-btn'])
Z([[2,'?:'],[[7],[3,'drawClicked']],[1,'opacity: 0.6;'],[1,'']])
Z([1,'https://p0.meituan.net/mallimgs/7843b91660590658b439364857c7cfc377147.png'])
Z([[9],[[8],'width',[1,'182rpx']],[[8],'height',[1,'182rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_32=true;
var x=['./asyncPackages/standardLanding/abfd.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_32_1()
var b1Q=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var o2Q=_n('view')
_rz(z,o2Q,'class',14,e,s,gg)
var x3Q=_mz(z,'aebi',['class',15,'src',1,'webpConf',2],[],e,s,gg)
_(o2Q,x3Q)
var o4Q=_v()
_(o2Q,o4Q)
var f5Q=function(h7Q,c6Q,o8Q,gg){
var o0Q=_v()
_(o8Q,o0Q)
if(_oz(z,21,h7Q,c6Q,gg)){o0Q.wxVkey=1
var lAR=_mz(z,'aebi',['src',22,'style',1,'webpConf',2],[],h7Q,c6Q,gg)
_(o0Q,lAR)
}
else{o0Q.wxVkey=2
var aBR=_mz(z,'view',['bindtap',25,'class',1,'style',2],[],h7Q,c6Q,gg)
var tCR=_mz(z,'aebi',['src',28,'webpConf',1],[],h7Q,c6Q,gg)
_(aBR,tCR)
_(o0Q,aBR)
}
o0Q.wxXCkey=1
o0Q.wxXCkey=3
o0Q.wxXCkey=3
return o8Q
}
o4Q.wxXCkey=4
_2z(z,19,f5Q,e,s,gg,o4Q,'item','index','index')
_(b1Q,o2Q)
_(r,b1Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/abfd.wxml'] = [$gwx43_XC_32, './asyncPackages/standardLanding/abfd.wxml'];else __wxAppCode__['asyncPackages/standardLanding/abfd.wxml'] = $gwx43_XC_32( './asyncPackages/standardLanding/abfd.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/abfd";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/abfd.js";define("asyncPackages/standardLanding/abfd.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("./_api.js").qw.getApp)().yx_req("./1838.js"),i=require("./d61a.js"),e=t(require("./3a43.js")),a=t(require("./2014.js")),n={0:1,1:3,2:5,3:7},r={0:0,1:2,2:4,3:6},o=0,p=30,c=0;function s(t){return"https://p1.meituan.net/mallimgs/"+(t?"0a49c04c7d036eeb887e6f4c48fbd04813299":"525d38a3cd443c7e06d772c73e05f09213149")+".png"}var d=[{activeIndex:0,isbtn:!1,priceArr:-1,faceimg:!0,img:s(!0)},{activeIndex:1,isbtn:!1,priceArr:0,faceimg:!1,img:s(!1)},{activeIndex:2,isbtn:!1,priceArr:-1,faceimg:!0,img:s(!0)},{activeIndex:7,isbtn:!1,priceArr:3,faceimg:!1,img:s(!1)},{isbtn:!0},{activeIndex:3,isbtn:!1,priceArr:1,faceimg:!1,img:s(!1)},{activeIndex:6,isbtn:!1,priceArr:-1,faceimg:!0,img:s(!0)},{activeIndex:5,isbtn:!1,priceArr:2,faceimg:!1,img:s(!1)},{activeIndex:4,isbtn:!1,priceArr:-1,faceimg:!0,img:s(!0)}];(0,a.default)({data:{drawData:d,activeIndex:-1,showCountDown:!0},methods:{observerDy:function(t){this.dyProps=t;var a=t.popData;this.popData=t.popData,this.popupIndex=t.popupIndex,a.bgPic?(this.randomPriceList(),(0,i.dispatchAction)(this,e.default,i.PopupFlowAction.Show),this.setData({lastSeconds:a.lastSeconds})):this.popFinish()},draw:function(){if(this.click)return!1;this.click=!0,this.speed=100,this.setData({isbtn:!0,showCountDown:!1}),this.roll()},roll:function(){var t=this;c+=1,this.setData({activeIndex:this.data.activeIndex>=7?0:this.data.activeIndex+1}),c>60&&this.data.activeIndex===this.prizeId?(clearTimeout(this.timer),o=0,c=0,this.click=!1,setTimeout((function(){(0,i.dispatchAction)(t,e.default,i.PopupFlowAction.ActiveClick)}),500)):(c<50?p-=20:50===c?o=8*Math.random()|0:c>60&&(0===o&&7===this.data.activeIndex||o===this.data.activeIndex+1)?p+=90:p+=30,p<30&&(p=30),this.timer=setTimeout(this.roll.bind(this),p))},randomPriceList:function(){var t=this.popData.awards;if(t){var i=null==t?void 0:t.slice(0,4),e=i.map((function(t){return t.value.text})),a=[];this.randomNum=Math.floor(4*Math.random());var o=i.findIndex((function(t){return t.valid}));-1===o?this.prizeId=r[this.randomNum]:(this.prizeItem=i[o],this.prizeId=n[o]);for(var p=0;p<4;p++)a[p]=e[p];this.setData({priceArr:a})}},popClick:function(t){var e,a,n=this;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){if(n.popupIndex<n.popData.maxLength)n.triggerEvent("popupAction",{type:i.PopupFlowAction.Next});else{var t,e,a=((null==(t=n.data)||null==(e=t.dyProps)?void 0:e.popData)||{}).jumpUrl;a?n.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:a}}):n.popFinish()}},from:(null==(e=t.target)||null==(a=e.dataset)?void 0:a.from)||"",lxData:{popup_type:1,module_index_id:this.popupIndex,index_id:-999}}})},popFinish:function(){var t=this;this.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/abfd.js'});require("asyncPackages/standardLanding/abfd.js");$gwx43_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_33 || [];
function gz$gwx43_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_33=true;
var x=['./asyncPackages/standardLanding/alita.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_33_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/alita.wxml'] = [$gwx43_XC_33, './asyncPackages/standardLanding/alita.wxml'];else __wxAppCode__['asyncPackages/standardLanding/alita.wxml'] = $gwx43_XC_33( './asyncPackages/standardLanding/alita.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/alita";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/alita.js";define("asyncPackages/standardLanding/alita.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(e)({});
},{isPage:true,isComponent:true,currentFile:'asyncPackages/standardLanding/alita.js'});require("asyncPackages/standardLanding/alita.js");$gwx43_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_34 || [];
function gz$gwx43_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[2])
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'dyReady']]])
Z(z[1])
Z([3,'center'])
Z([3,'100'])
Z([3,'item'])
Z([[6],[[7],[3,'renderData']],[3,'itemList']])
Z([3,'index'])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'turnTableAni',[[7],[3,'turnTableAni']]]],[[8],'activeIndex',[[7],[3,'activeIndex']]]],[[8],'sudokuRollEnd',[[7],[3,'sudokuRollEnd']]]])
Z([[6],[[7],[3,'item']],[3,'type']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_34=true;
var x=['./asyncPackages/standardLanding/bbc6.wxml','./7fa4.wxml','./ef63.wxml','./0e8d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_34_1()
var oFR=e_[x[0]].i
_ai(oFR,x[1],e_,x[0],1,1)
_ai(oFR,x[2],e_,x[0],1,28)
_ai(oFR,x[3],e_,x[0],1,55)
var xGR=_mz(z,'agde',['bindclose',0,'closeOnClickMask',1,'containerStyle',1,'customIpxBarColor',2,'isCatchTouchMove',3,'isFullScreen',4,'isShowIpxBar',5,'mask',6,'maskStyle',7,'show',8,'showCloseButton',9,'type',10,'zIndex',11],[],e,s,gg)
var oHR=_v()
_(xGR,oHR)
var fIR=function(hKR,cJR,oLR,gg){
var oNR=_v()
_(oLR,oNR)
var lOR=_oz(z,17,hKR,cJR,gg)
var aPR=_gd(x[0],lOR,e_,d_)
if(aPR){
var tQR=_1z(z,16,hKR,cJR,gg) || {}
var cur_globalf=gg.f
oNR.wxXCkey=3
aPR(tQR,tQR,oNR,gg)
gg.f=cur_globalf
}
else _w(lOR,x[0],1,689)
return oLR
}
oHR.wxXCkey=2
_2z(z,14,fIR,e,s,gg,oHR,'item','index','index')
_(r,xGR)
oFR.pop()
oFR.pop()
oFR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/bbc6.wxml'] = [$gwx43_XC_34, './asyncPackages/standardLanding/bbc6.wxml'];else __wxAppCode__['asyncPackages/standardLanding/bbc6.wxml'] = $gwx43_XC_34( './asyncPackages/standardLanding/bbc6.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/bbc6";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/bbc6.js";define("asyncPackages/standardLanding/bbc6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(require("./dd4b.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/bbc6.js'});require("asyncPackages/standardLanding/bbc6.js");$gwx43_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_35 || [];
function gz$gwx43_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'displayMode']],[1,'popup']])
Z([3,'clickClose'])
Z([3,'clickMask'])
Z([[12],[[6],[[7],[3,'utils']],[3,'clacCloseBtnOffset']],[[5],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]],[[7],[3,'recallStyle']]]])
Z([1,false])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z(z[4])
Z([1,true])
Z(z[8])
Z(z[5])
Z([[7],[3,'show']])
Z([3,'center'])
Z([1,110])
Z([3,'mounted'])
Z([3,'mvComp'])
Z([[10],[[9],[[9],[[8],'popData',[[7],[3,'popData']]],[[8],'receiveBtnCountDown',[[7],[3,'receiveBtnCountDown']]]],[[8],'recallStyle',[[7],[3,'recallStyle']]]]])
Z([3,'box-pop'])
Z(z[17])
Z(z[17])
Z([3,'box-pop-bg'])
Z([3,'https://p1.meituan.net/travelcube/a9c0f59aff7c7f2b19771d8a553dce5e77163.png'])
Z([[9],[[8],'width',[1,'660rpx']],[[8],'height',[1,'660rpx']]])
Z([3,'boxMounted'])
Z(z[15])
Z([3,'boxTap'])
Z([3,'box-con'])
Z([3,'https://p1.meituan.net/travelcube/efc7cb57381e9dbca6a5641d146b059531865.png'])
Z([[9],[[8],'width',[1,'380rpx']],[[8],'height',[1,'340rpx']]])
Z([3,'https://p0.meituan.net/travelcube/67e3647ad55dd3a8d28365e74b44a83720416.png'])
Z([[9],[[8],'width',[1,'380rpx']],[[8],'height',[1,'213rpx']]])
Z([3,'https://p1.meituan.net/travelcube/848b24c4978cc84a835c360ab3372c33122901.png'])
Z([[9],[[8],'width',[1,'676rpx']],[[8],'height',[1,'646rpx']]])
Z([[10],[[9],[[8],'popData',[[7],[3,'popData']]],[[8],'receiveBtnCountDown',[[7],[3,'receiveBtnCountDown']]]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'recallStyle']],[1,'v2']],[1,'awarp-pop-new'],[1,'awarp-pop']])
Z([3,'awarp-pop'])
Z([3,'awarp-pop-content'])
Z([[12],[[6],[[7],[3,'utils']],[3,'clacPopStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]]])
Z([3,'pop-header'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupTop']],[1,'https://p0.meituan.net/travelcube/713137c698aa6c5a1aee2566130839fa46966.png']])
Z([[9],[[8],'height',[1,'200rpx']],[[8],'width',[1,'640rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'couponList']],[[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,0]]])
Z(z[4])
Z([3,'scroll'])
Z(z[8])
Z([[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,3]])
Z(z[4])
Z([[12],[[6],[[7],[3,'utils']],[3,'scrollViewStyle']],[[5],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']]]])
Z([[6],[[7],[3,'popData']],[3,'couponList']])
Z([3,'index'])
Z([3,'b_youxuan_yzmq567b_mv'])
Z([3,'mvReport'])
Z([[9],[[9],[[8],'activity_id',[[6],[[7],[3,'item']],[3,'activityId']]],[[8],'coupon_id',[[6],[[7],[3,'item']],[3,'couponCode']]]],[[8],'coupon_index',[[7],[3,'index']]]])
Z([3,'handler'])
Z([3,'coupon'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'coupon-left'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'reduceType']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'reduceType']],[1,3]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'reduceType']],[1,2]])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'coupon-right-style-a'])
Z([3,'icon-arrow'])
Z(z[8])
Z([3,'https://p0.meituan.net/travelcube/5f3cae56144ac10f5c4e228b6be50388369.png'])
Z([[9],[[8],'height',[1,'40rpx']],[[8],'width',[1,'40rpx']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'platformType']],[1,2]])
Z([3,'coupon-tag'])
Z(z[8])
Z([3,'https://p0.meituan.net/travelcube/df6a1f7ca506a66c551b451163fdd3cb5940.png'])
Z([[9],[[8],'height',[1,'30rpx']],[[8],'width',[1,'104rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'popData']],[3,'couponList']],[[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[3,'length']],[1,3]]])
Z([3,'pop-footer footer-offset'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBottom']],[1,'https://p0.meituan.net/travelcube/e4c5a15fc2b3c442a93b3cfba52067a66064.png']])
Z([[9],[[8],'height',[1,'184rpx']],[[8],'width',[1,'640rpx']]])
Z([3,'b_youxuan_zas2hkcp_mv'])
Z([3,'onRecieveMvReport'])
Z([3,'btn-bg'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBtn']],[1,'https://p0.meituan.net/travelcube/6212312c0f36637fb7df68fedfc048064632.png']])
Z([[9],[[8],'height',[1,'96rpx']],[[8],'width',[1,'420rpx']]])
Z([3,'awarp-pop-new'])
Z([3,'awarp-pop-content-new'])
Z([3,'pop-header-new'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupTitle']],[1,'https://p0.meituan.net/travelcube/b36533ee4953743dd2fd80a31050296366922.png']])
Z([[9],[[8],'height',[1,'392rpx']],[[8],'width',[1,'672rpx']]])
Z([3,'coupon-bg-new'])
Z(z[8])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'popupBg']],[1,'https://p0.meituan.net/travelcube/3ccac7165ab779c425ef47f9aba9028b238281.png']])
Z([[9],[[8],'height',[1,'753rpx']],[[8],'width',[1,'695rpx']]])
Z(z[42])
Z(z[51])
Z(z[52])
Z([[9],[[9],[[8],'activity_id',[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'activityId']]],[[8],'coupon_id',[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'couponCode']]]],[[8],'coupon_index',[1,0]]])
Z([3,'coupon-new'])
Z([a,[3,'color: '],[[2,'||'],[[6],[[7],[3,'popData']],[3,'popupTextColor']],[1,'#FFFEE8']]])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'reduceType']],[1,1]],[[2,'==='],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'reduceType']],[1,3]]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'popData']],[3,'couponList']],[1,0]],[3,'reduceType']],[1,2]])
Z(z[77])
Z(z[78])
Z(z[62])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_35=true;
var x=['./asyncPackages/standardLanding/bf27.wxml'];d_[x[0]]={}
d_[x[0]]["box-pop"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':box-pop'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',19,e,s,gg)
var xC=_mz(z,'aebi',['class',20,'src',1,'webpConf',2],[],e,s,gg)
_(oB,xC)
var oD=_mz(z,'gfdd',['noData',-1,'bindmvReport',23,'class',1],[],e,s,gg)
var fE=_mz(z,'view',['catchtap',25,'class',1],[],e,s,gg)
var cF=_mz(z,'aebi',['isBlockImg',-1,'src',27,'webpConf',1],[],e,s,gg)
_(fE,cF)
var hG=_mz(z,'aebi',['isBlockImg',-1,'src',29,'webpConf',1],[],e,s,gg)
_(fE,hG)
_(oD,fE)
_(oB,oD)
var oH=_mz(z,'aebi',['src',31,'webpConf',1],[],e,s,gg)
_(oB,oH)
var cI=_v()
_(oB,cI)
var oJ=_oz(z,34,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],86,1499)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["awarp-pop"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':awarp-pop'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',36,'style',1],[],e,s,gg)
var fE=_mz(z,'aebi',['class',38,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,42,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'scroll-view',['bounces',43,'class',1,'enhanced',2,'scrollY',3,'showScrollbar',4,'style',5],[],e,s,gg)
var hG=_v()
_(cF,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'gfdd',['bid',51,'bindmvReport',1,'lxParams',2],[],oJ,cI,gg)
var eN=_mz(z,'view',['catchtap',54,'class',1,'data-index',2,'data-item',3],[],oJ,cI,gg)
var oP=_n('view')
_rz(z,oP,'class',58,oJ,cI,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,59,oJ,cI,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,60,oJ,cI,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(eN,oP)
var fS=_v()
_(eN,fS)
var cT=_oz(z,62,oJ,cI,gg)
var hU=_gd(x[0],cT,e_,d_)
if(hU){
var oV=_1z(z,61,oJ,cI,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[0],86,3130)
var cW=_mz(z,'aebi',['class',63,'isBlockImg',1,'src',2,'webpConf',3],[],oJ,cI,gg)
_(eN,cW)
var bO=_v()
_(eN,bO)
if(_oz(z,67,oJ,cI,gg)){bO.wxVkey=1
var oX=_mz(z,'aebi',['class',68,'isBlockImg',1,'src',2,'webpConf',3],[],oJ,cI,gg)
_(bO,oX)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(tM,eN)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,49,oH,e,s,gg,hG,'item','index','index')
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,72,e,s,gg)){oD.wxVkey=1
var lY=_mz(z,'aebi',['class',73,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oD,lY)
}
var aZ=_mz(z,'gfdd',['noData',-1,'bid',77,'bindmvReport',1],[],e,s,gg)
var t1=_mz(z,'aebi',['class',79,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(aZ,t1)
_(oB,aZ)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["awarp-pop-new"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':awarp-pop-new'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',84,e,s,gg)
var oD=_mz(z,'aebi',['class',85,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'aebi',['class',89,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,93,e,s,gg)){xC.wxVkey=1
var cF=_mz(z,'gfdd',['bid',94,'bindmvReport',1,'lxParams',2],[],e,s,gg)
var hG=_mz(z,'view',['class',97,'style',1],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,99,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,100,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(cF,hG)
_(xC,cF)
}
var oJ=_mz(z,'gfdd',['noData',-1,'bid',101,'bindmvReport',1],[],e,s,gg)
_(oB,oJ)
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
d_[x[0]]["coupon-right-style-a"]=function(e,s,r,gg){
var z=gz$gwx43_XC_35_1()
var b=x[0]+':coupon-right-style-a'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/bf27.wxml"],"",1)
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
var z=gz$gwx43_XC_35_1()
var bSR=_v()
_(r,bSR)
if(_oz(z,0,e,s,gg)){bSR.wxVkey=1
var oTR=_mz(z,'agde',['lockScroll',-1,'showCloseButton',-1,'bind:clickclose',1,'bind:clickmask',1,'closeBtnStyle',2,'closeOnClickMask',3,'containerStyle',4,'customIpxBarColor',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'type',11,'zIndex',12],[],e,s,gg)
var xUR=_mz(z,'gfdd',['noData',-1,'bindmvReport',14,'class',1],[],e,s,gg)
var oVR=_v()
_(xUR,oVR)
var fWR=_oz(z,17,e,s,gg)
var cXR=_gd(x[0],fWR,e_,d_)
if(cXR){
var hYR=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
oVR.wxXCkey=3
cXR(hYR,hYR,oVR,gg)
gg.f=cur_globalf
}
else _w(fWR,x[0],86,504)
_(oTR,xUR)
_(bSR,oTR)
}
bSR.wxXCkey=1
bSR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/bf27.wxml'] = [$gwx43_XC_35, './asyncPackages/standardLanding/bf27.wxml'];else __wxAppCode__['asyncPackages/standardLanding/bf27.wxml'] = $gwx43_XC_35( './asyncPackages/standardLanding/bf27.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/bf27";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/bf27.js";define("asyncPackages/standardLanding/bf27.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),i=e().yx_req("./1838.js"),o=i(e().yx_req("./9af8.js")),n=require("./c3d0.js"),a=i(e().yx_req("./2514.js")),r=e().yx_req("./2ed2.js"),c="SKY_LAND_COUPON",u=e(),s={button_name:"立即领取",long_activity_type:"tianjiang",popup_id:"-999",popup_type:"-999",resource_id:"-999",resource_name:"-999"};(0,n.newPopup)({data:{isRotary:!1,rotaryResult:!1,countdown:5,receiveBtnCountDown:5,recallStyle:"v1"},lifetimes:{attached:function(){"v2"===this.data.popData.popupStyle&&this.setData({receiveBtnCountDown:3,recallStyle:"v2"}),"layer"===this.data.popData.displayMode&&(this.showRedpacketPopupBindThis=this.showRedpacketPopup.bind(this),a.default.on(u.$event.CONTANTS.SHOW_REDPACKET_POPUP,this.showRedpacketPopupBindThis),a.default.on(u.$event.CONTANTS.ON_HIDE_SOURCE_LAYER,this.showRedpacketPopupBindThis))},detached:function(){clearTimeout(this.toastFinshTimer),clearTimeout(this.countDownTimer),"layer"===this.data.popData.displayMode&&(a.default.off(u.$event.CONTANTS.SHOW_REDPACKET_POPUP,this.showRedpacketPopupBindThis),a.default.off(u.$event.CONTANTS.ON_HIDE_SOURCE_LAYER,this.showRedpacketPopupBindThis))},ready:function(){var e=this;"popup"===this.data.popData.displayMode&&setTimeout((function(){e.checkReceiveBtnCountDown()}),1e3)}},methods:{checkReceiveBtnCountDown:function(){var e=this;r.log.info(c,"立即领取按钮倒计时启动"),this.countDownTimer=setInterval((function(){var t=e.data.receiveBtnCountDown-1;e.setData({receiveBtnCountDown:t}),t<1&&(r.log.info(c,"倒计时结束"),clearTimeout(e.countDownTimer),e.handleClickRecieve())}),1e3)},mvReport:function(e){var t=e.detail||{},i=t.bid,o=t.lxParams,n=void 0===o?{}:o;this.mv({bid:i,lxParams:n})},boxMounted:function(){var e;null==u||null==(e=u.$lxLog)||e.mv("b_youxuan_zqxzbmvb_mv")},boxTap:function(){var e;null==u||null==(e=u.$lxLog)||e.mc("b_youxuan_zqxzbmvb_mc")},handler:function(i){var n=this;return(0,o.default)(t.mark((function o(){var a,r,c,u,s,l,p,d;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return clearTimeout(n.countDownTimer),u=(null==(a=i.currentTarget)?void 0:a.dataset)||{},s=u.item,l=void 0===s?{}:s,p=u.index,d=l.jumpUrl,n.mc({bid:"b_youxuan_yzmq567b_mc",lxParams:{activity_id:l.activityId,coupon_id:l.couponCode,coupon_index:p,item_id:l.couponCode,index_id:p,item_type:"coupon"}}),t.next=6,n.subscribe("TJTJSC");case 6:"pages/index/index"===(null==(r=e())||null==(c=r.page())?void 0:c.route)?n.goto(d,{module_from:"13",page_from:"tianjiang"}):n.finish();case 7:case"end":return t.stop()}}),o)})))()},onRecieveMvReport:function(e){u.$lxLog.mv(e.detail.bid,s)},handleClickRecieve:function(){var e,t,i;if(clearTimeout(this.countDownTimer),null==u||null==(e=u.$lxLog)||e.mc("b_youxuan_zas2hkcp_mc",s),null!=(t=this.data.popData)&&t.disableRoute)this.finish();else if(!((null==(i=u.page())?void 0:i.route)||"").includes("igrocery://www.grocery.com/recallTakeover")||"v2"!==this.data.recallStyle){var o="v2"===this.data.recallStyle?"igrocery://www.grocery.com/recallTakeover?page_from=tianjiang&module_from=13":"igrocery://www.grocery.com/coupon_list?need_login=1&module_from=13";this.goto(o,{page_from:"tianjiang"})}},clickClose:function(){var e=this;return(0,o.default)(t.mark((function i(){return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:clearTimeout(e.countDownTimer),e.finish(),e.subscribe("TJTJSCQW");case 3:case"end":return t.stop()}}),i)})))()},clickMask:function(){clearTimeout(this.countDownTimer),this.finish(),this.subscribe("TJTJSCAS")},toastFinsh:function(t){var i=this;return new Promise((function(o){var n,a,r;null==(n=e())||null==(a=n.page())||null==(r=a.toast)||r.call(a,t),i.toastFinshTimer=setTimeout((function(){o()}),2e3)}))},subscribe:function(e){var i=this;return(0,o.default)(t.mark((function o(){var n;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(null==(n=i.data.popData)||!n.disableSubscribe){t.next=2;break}return t.abrupt("return");case 2:r.log.info(c,"subscribe sceneCode: "+e);case 3:case"end":return t.stop()}}),o)})))()},layerClick:function(e){var t;this.mc();var i=(null==(t=e.currentTarget)?void 0:t.dataset)||{},o=i.item,n=void 0===o?{}:o,a=i.index,r=i.layertype,c=this.data,u=c.recallStyle,s=c.popData.assignCount,l=n.jumpUrl;"single-coupon"===r&&(s>1&&(l="igrocery://www.grocery.com/coupon_list?need_login=1"),1===s&&"v2"===u&&(l="igrocery://www.grocery.com/recallTakeover?page_from=tianjiang")),"multi-coupon"===r&&0===a&&"v2"===u&&(l="igrocery://www.grocery.com/recallTakeover?page_from=tianjiang"),l?this.goto(l,{module_from:"13",pageFrom:"tianjiang"}):this.finish()},showRedpacketPopup:function(e){e&&this.finish()}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/bf27.js'});require("asyncPackages/standardLanding/bf27.js");$gwx43_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_36 || [];
function gz$gwx43_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showDrop']],[[7],[3,'couponData']]],[[6],[[7],[3,'couponData']],[3,'length']]])
Z([3,'close'])
Z([1,true])
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'couponData']],[3,'length']],[1,3]],[1,'top: 54%;'],[1,'']])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z([3,'\x27\x27'])
Z(z[0])
Z(z[5])
Z([3,'top_center'])
Z([3,'100'])
Z([3,'drop-content'])
Z([[7],[3,'dropCouponPic']])
Z([3,'bitc-image'])
Z(z[15])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'320rpx']]])
Z([3,'drop-item-container'])
Z([[12],[[6],[[7],[3,'util']],[3,'formatLists']],[[5],[[7],[3,'couponData']]]])
Z([3,'couponId'])
Z([[10],[[7],[3,'item']]])
Z([3,'dropItem'])
Z([[7],[3,'btnAction']])
Z([3,'drop-use-button'])
Z([3,'drop-use-button-image'])
Z([3,'https://p0.meituan.net/groceryimages/0d942dfafd7fa53aefd1948756e2cea75816.png'])
Z([3,'left: 0;position: absolute;top: 0;z-index: -1;'])
Z([[9],[[8],'width',[1,'550rpx']],[[8],'height',[1,'97rpx']]])
Z(z[1])
Z([3,'drop-close-button'])
Z([3,'https://p1.meituan.net/scarlett/0f1136ef5ddafb44270c28951bca10f63136.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_36=true;
var x=['./asyncPackages/standardLanding/c501.wxml','./173c.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_36_1()
var c1R=e_[x[0]].i
_ai(c1R,x[1],e_,x[0],1,38)
var o2R=_v()
_(r,o2R)
if(_oz(z,0,e,s,gg)){o2R.wxVkey=1
var l3R=_mz(z,'agde',['bindclose',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var a4R=_n('view')
_rz(z,a4R,'class',14,e,s,gg)
var t5R=_v()
_(a4R,t5R)
if(_oz(z,15,e,s,gg)){t5R.wxVkey=1
var e6R=_mz(z,'aebi',['isBlockImg',-1,'class',16,'src',1,'webpConf',2],[],e,s,gg)
_(t5R,e6R)
}
var b7R=_n('view')
_rz(z,b7R,'class',19,e,s,gg)
var o8R=_v()
_(b7R,o8R)
var x9R=function(fAS,o0R,cBS,gg){
var oDS=_v()
_(cBS,oDS)
var cES=_oz(z,23,fAS,o0R,gg)
var oFS=_gd(x[0],cES,e_,d_)
if(oFS){
var lGS=_1z(z,22,fAS,o0R,gg) || {}
var cur_globalf=gg.f
oDS.wxXCkey=3
oFS(lGS,lGS,oDS,gg)
gg.f=cur_globalf
}
else _w(cES,x[0],1,927)
return cBS
}
o8R.wxXCkey=2
_2z(z,20,x9R,e,s,gg,o8R,'item','index','couponId')
var aHS=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var tIS=_mz(z,'aebi',['isBlockImg',-1,'customClass',26,'src',1,'styleStr',2,'webpConf',3],[],e,s,gg)
_(aHS,tIS)
_(b7R,aHS)
_(a4R,b7R)
var eJS=_mz(z,'image',['bindtap',30,'class',1,'src',2],[],e,s,gg)
_(a4R,eJS)
t5R.wxXCkey=1
t5R.wxXCkey=3
_(l3R,a4R)
_(o2R,l3R)
}
o2R.wxXCkey=1
o2R.wxXCkey=3
c1R.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c501.wxml'] = [$gwx43_XC_36, './asyncPackages/standardLanding/c501.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c501.wxml'] = $gwx43_XC_36( './asyncPackages/standardLanding/c501.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/c501";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/c501.js";define("asyncPackages/standardLanding/c501.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,o=require("./_api.js").qw.Component,e=t().yx_req("./b8a1.js")(o),r=t();e({properties:{couponData:{type:Array,value:[]},dropCouponPic:{type:String,value:""},bgColor:{type:String},btnColor:{type:String},showDrop:{type:Boolean,value:!1},btnTxt:{type:String,value:"查看红包"},btnLink:{type:String,value:""},btnAction:{type:String,value:"couponList"}},data:{show:!1},methods:{close:function(){this.triggerEvent("close")},couponList:function(){this.triggerEvent("close"),r.$router.goto("igrocery://www.grocery.com/coupon_list")},useNow:function(){this.triggerEvent("activeClick"),this.triggerEvent("willGoLandPage"),this.data.btnLink?r.$router.goto(this.data.btnLink):r.$router.goto("igrocery://www.grocery.com/coupon_list")}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/c501.js'});require("asyncPackages/standardLanding/c501.js");$gwx43_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_37 || [];
function gz$gwx43_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z([3,'margin: 84rpx 0 40rpx 0;'])
Z([3,'https://p0.meituan.net/travelcube/1dbbefad37ed7717d1eb0d683bde4b872158307.png'])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'713rpx']]])
Z([3,'newPopClick'])
Z([3,'rewarn-sku-container'])
Z([3,'left: 30rpx;top: 200rpx;'])
Z([3,'sku'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([3,'reward-pop-sku'])
Z([a,[3,'margin-right:'],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[1,18],[1,0]],[3,'rpx;'],[[12],[[6],[[7],[3,'styles']],[3,'getSkuStyle']],[[5],[[5],[[5],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'ext']]],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'abResult']]]],[[7],[3,'index']]],[[7],[3,'frontIndex']]]]])
Z([3,'rewarn-sku-el'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'whitePicUrl']],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'gifPicUrl']]],[[6],[[6],[[7],[3,'sku']],[3,'skuPic']],[3,'picUrl']]],[1,'https://p0.meituan.net/mpe/789504cc7c28ae2ecd4151a6c557ca341958.png']])
Z([[9],[[8],'width',[1,'240rpx']],[[8],'height',[1,'240rpx']]])
Z([3,'rewarn-sku-el tag'])
Z([3,'https://p0.meituan.net/travelcube/a6b5c440a264da84a1e7a9b201515f1481580.png'])
Z([[9],[[8],'width',[1,'240rpx']],[[8],'height',[1,'48rpx']]])
Z(z[9])
Z([3,'reward-pop-btn'])
Z([[12],[[6],[[7],[3,'cdn']],[3,'t']],[[5],[[5],[1,'lijiqianggou']],[1,'.gif']]])
Z([[9],[[8],'width',[1,'558rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_37=true;
var x=['./asyncPackages/standardLanding/c670.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_37_1()
var oLS=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var xMS=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oNS=_mz(z,'aebi',['src',7,'webpConf',1],[],e,s,gg)
_(xMS,oNS)
var fOS=_mz(z,'view',['bindtap',9,'class',1,'style',2],[],e,s,gg)
var cPS=_v()
_(fOS,cPS)
var hQS=function(cSS,oRS,oTS,gg){
var aVS=_mz(z,'view',['class',15,'style',1],[],cSS,oRS,gg)
var tWS=_mz(z,'aebi',['class',17,'src',1,'webpConf',2],[],cSS,oRS,gg)
_(aVS,tWS)
var eXS=_mz(z,'aebi',['class',20,'src',1,'webpConf',2],[],cSS,oRS,gg)
_(aVS,eXS)
_(oTS,aVS)
return oTS
}
cPS.wxXCkey=4
_2z(z,13,hQS,e,s,gg,cPS,'sku','index','skuId')
_(xMS,fOS)
var bYS=_n('view')
_rz(z,bYS,'bindtap',23,e,s,gg)
var oZS=_mz(z,'aebi',['class',24,'src',1,'webpConf',2],[],e,s,gg)
_(bYS,oZS)
_(xMS,bYS)
_(oLS,xMS)
_(r,oLS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c670.wxml'] = [$gwx43_XC_37, './asyncPackages/standardLanding/c670.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c670.wxml'] = $gwx43_XC_37( './asyncPackages/standardLanding/c670.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/c670";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/c670.js";define("asyncPackages/standardLanding/c670.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=t().yx_req("./1838.js"),i=require("./d61a.js"),n=require("./2774.js");(0,e(require("./2014.js")).default)({data:{rewardNowTime:Date.now(),frontIndex:0},attached:function(){var t=this;this.interval=setInterval((function(){t.setData({frontIndex:(t.data.frontIndex+1)%4})}),1300)},detached:function(){this.interval&&(clearInterval(this.interval),this.interval=null)},methods:{observerDy:function(t){var e=t.popData;(0,n.gbcShowLxData)(this,t),this.startRewardCountTime(e),this.setData({show:!0,bgPic:e.bgPic,popData:e})},startRewardCountTime:function(t){var e=this,i=(new Date).getTime(),n=t.endTime;n&&(this.rewardCountTimeInterval||(this.rewardCountTimeInterval=setInterval((function(){n>=(i=1e3*(i/1e3+1))?e.setData({rewardNowTime:i}):(clearInterval(e.rewardCountTimeInterval),e.rewardCountTimeInterval=null)}),1e3)))},newPopClick:function(){var e=this;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(n){var r,a,o;if(n)return null==(o=t())||o.page().toast("抱歉，你不是新用户哦，不能参加新人礼包抽奖活动，看看其他秒杀商品吧"),void e.popFinish();var p=((null==(r=e.data)||null==(a=r.dyProps)?void 0:a.popData)||{}).jumpUrl;e.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:p||"igrocery://www.grocery.com/centBuy"}})}}})},popFinish:function(){var t=this;this.interval&&(clearInterval(this.interval),this.interval=null),this.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/c670.js'});require("asyncPackages/standardLanding/c670.js");$gwx43_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_38 || [];
function gz$gwx43_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'base-pop'])
Z([3,'margin-top:60rpx;'])
Z([3,'bg-image'])
Z(z[2])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'750rpx']]])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'pop-sku'])
Z([3,'sku-image'])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuPic']],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']]])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'iconUrl']]])
Z([3,'sku-image-icon'])
Z(z[2])
Z(z[29])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_38=true;
var x=['./asyncPackages/standardLanding/c82d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_38_1()
var o2S=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var f3S=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var c4S=_mz(z,'aebi',['class',16,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(f3S,c4S)
var h5S=_v()
_(f3S,h5S)
var o6S=function(o8S,c7S,l9S,gg){
var tAT=_v()
_(l9S,tAT)
if(_oz(z,22,o8S,c7S,gg)){tAT.wxVkey=1
var eBT=_n('view')
_rz(z,eBT,'class',23,o8S,c7S,gg)
var oDT=_mz(z,'aebi',['class',24,'isBlockImg',1,'src',2,'webpConf',3],[],o8S,c7S,gg)
_(eBT,oDT)
var bCT=_v()
_(eBT,bCT)
if(_oz(z,28,o8S,c7S,gg)){bCT.wxVkey=1
var xET=_v()
_(bCT,xET)
if(_oz(z,29,o8S,c7S,gg)){xET.wxVkey=1
var oFT=_mz(z,'aebi',['class',30,'isBlockImg',1,'src',2,'webpConf',3],[],o8S,c7S,gg)
_(xET,oFT)
}
xET.wxXCkey=1
xET.wxXCkey=3
}
bCT.wxXCkey=1
bCT.wxXCkey=3
_(tAT,eBT)
}
tAT.wxXCkey=1
tAT.wxXCkey=3
return l9S
}
h5S.wxXCkey=4
_2z(z,20,o6S,e,s,gg,h5S,'item','index','skuId')
_(o2S,f3S)
_(r,o2S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c82d.wxml'] = [$gwx43_XC_38, './asyncPackages/standardLanding/c82d.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c82d.wxml'] = $gwx43_XC_38( './asyncPackages/standardLanding/c82d.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/c82d";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/c82d.js";define("asyncPackages/standardLanding/c82d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,i=require("./_api.js").qw.Component,e=t().yx_req("./b8a1.js")(i);t(),e(new function(){this.methods={popFinish:function(){this.triggerEvent("popFinish"),this.setData({show:!1})},activeClick:function(){this.triggerEvent("activeClick")}},this.properties={show:{type:Boolean},popData:{type:Object}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/c82d.js'});require("asyncPackages/standardLanding/c82d.js");$gwx43_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_39 || [];
function gz$gwx43_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:-96rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'isRookieBack']],[1,'activeClick'],[1,'']])
Z([a,[3,'base-pop '],[[6],[[7],[3,'popData']],[3,'activityName']]])
Z([3,'margin:-10rpx 0 -10rpx 0'])
Z([3,'bg-image'])
Z(z[2])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'backgroundImage']]])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'803rpx']]])
Z([[6],[[7],[3,'popData']],[3,'endTime']])
Z([1,'transparent'])
Z([3,'onCouponCountDown'])
Z([3,'count-down'])
Z(z[21])
Z(z[5])
Z([3,'new-custom'])
Z([1,'#F20000'])
Z([[6],[[12],[[6],[[7],[3,'seperation']],[3,'splitDollors']],[[5],[[6],[[7],[3,'popData']],[3,'subTitle']]]],[1,1]])
Z(z[22])
Z([3,'cd-wrap'])
Z([3,'cd-dot'])
Z([3,'cd-num'])
Z([3,'cd-outter'])
Z(z[29])
Z(z[5])
Z(z[27])
Z([3,'pop-content'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'skuId'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'activeClick'])
Z([3,'pop-sku'])
Z([[7],[3,'index']])
Z(z[2])
Z([3,'sku-image'])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'skuPic']],[[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']]])
Z([3,'border-radius: 10rpx'])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
Z([[6],[[7],[3,'item']],[3,'skuProfitTag']])
Z([3,'sku-promotion'])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'iconUrl']])
Z([3,'sku-image-icon'])
Z(z[2])
Z(z[53])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
Z([[6],[[6],[[7],[3,'item']],[3,'skuProfitTag']],[3,'text']])
Z([3,'pop-user-info'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'extText']]],[[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']]])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z(z[41])
Z([3,'pop-user-head-image'])
Z(z[2])
Z([[7],[3,'item']])
Z([a,[3,'z-index:'],[[2,'-'],[1,5],[[7],[3,'index']]]])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'isRookieBack']],[[7],[3,'img38']],[[7],[3,'img45']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'ext']]],[[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'userNum']]])
Z(z[42])
Z([3,'pop-btn'])
Z([[6],[[7],[3,'popData']],[3,'isRookieBack']])
Z([3,'pop-btn-image'])
Z(z[2])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'seckill']],[1,'https://p0.meituan.net/scarlett/3774064b19a0afef0f467802a0d4a20f25787.png'],[1,'https://img.meituan.net/groceryapi/185eab25ce981345755d558183dbe2563453.png']])
Z([[9],[[8],'width',[1,'606rpx']],[[8],'height',[1,'156rpx']]])
Z([[6],[[7],[3,'popData']],[3,'isShare']])
Z([[2,'!'],[[6],[[7],[3,'popData']],[3,'isShare']]])
Z(z[42])
Z([3,'pop-btn-gif'])
Z(z[2])
Z([3,'https://img.meituan.net/groceryapi/e1882d11df9845a6af1c2e7b884b2cd690949.gif'])
Z([[9],[[8],'width',[1,'174rpx']],[[8],'height',[1,'174rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_39=true;
var x=['./asyncPackages/standardLanding/c89f.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_39_1()
var cHT=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var hIT=_mz(z,'view',['bind:tap',14,'class',1,'style',2],[],e,s,gg)
var oLT=_mz(z,'aebi',['class',17,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(hIT,oLT)
var oJT=_v()
_(hIT,oJT)
if(_oz(z,21,e,s,gg)){oJT.wxVkey=1
var lMT=_mz(z,'ejff',['backGroudColor',22,'bind:countEnd',1,'class',2,'endTime',3,'isUseEndSeconds',4,'scene',5,'textColor',6],[],e,s,gg)
_(oJT,lMT)
}
var cKT=_v()
_(hIT,cKT)
if(_oz(z,29,e,s,gg)){cKT.wxVkey=1
var aNT=_mz(z,'ejff',['backGroudColor',30,'class',1,'customerClassDot',2,'customerClassNum',3,'customerClassWrap',4,'endTime',5,'isUseEndSeconds',6,'scene',7],[],e,s,gg)
_(cKT,aNT)
}
var tOT=_n('view')
_rz(z,tOT,'class',38,e,s,gg)
var ePT=_v()
_(tOT,ePT)
var bQT=function(xST,oRT,oTT,gg){
var cVT=_v()
_(oTT,cVT)
if(_oz(z,41,xST,oRT,gg)){cVT.wxVkey=1
var hWT=_mz(z,'view',['catch:tap',42,'class',1,'data-index',2,'data-sku',3],[],xST,oRT,gg)
var cYT=_mz(z,'aebi',['class',46,'isBlockImg',1,'src',2,'styleStr',3,'webpConf',4],[],xST,oRT,gg)
_(hWT,cYT)
var oXT=_v()
_(hWT,oXT)
if(_oz(z,51,xST,oRT,gg)){oXT.wxVkey=1
var oZT=_n('view')
_rz(z,oZT,'class',52,xST,oRT,gg)
var l1T=_v()
_(oZT,l1T)
if(_oz(z,53,xST,oRT,gg)){l1T.wxVkey=1
var t3T=_mz(z,'aebi',['class',54,'isBlockImg',1,'src',2,'webpConf',3],[],xST,oRT,gg)
_(l1T,t3T)
}
var a2T=_v()
_(oZT,a2T)
if(_oz(z,58,xST,oRT,gg)){a2T.wxVkey=1
}
l1T.wxXCkey=1
l1T.wxXCkey=3
a2T.wxXCkey=1
_(oXT,oZT)
}
oXT.wxXCkey=1
oXT.wxXCkey=3
_(cVT,hWT)
}
cVT.wxXCkey=1
cVT.wxXCkey=3
return oTT
}
ePT.wxXCkey=4
_2z(z,39,bQT,e,s,gg,ePT,'item','index','skuId')
var e4T=_n('view')
_rz(z,e4T,'class',59,e,s,gg)
var b5T=_v()
_(e4T,b5T)
if(_oz(z,60,e,s,gg)){b5T.wxVkey=1
var x7T=_v()
_(b5T,x7T)
var o8T=function(c0T,f9T,hAU,gg){
var cCU=_v()
_(hAU,cCU)
if(_oz(z,62,c0T,f9T,gg)){cCU.wxVkey=1
var oDU=_mz(z,'aebi',['class',63,'isBlockImg',1,'src',2,'style',3,'webpConf',4],[],c0T,f9T,gg)
_(cCU,oDU)
}
cCU.wxXCkey=1
cCU.wxXCkey=3
return hAU
}
x7T.wxXCkey=4
_2z(z,61,o8T,e,s,gg,x7T,'item','index','')
}
var o6T=_v()
_(e4T,o6T)
if(_oz(z,68,e,s,gg)){o6T.wxVkey=1
}
b5T.wxXCkey=1
b5T.wxXCkey=3
o6T.wxXCkey=1
_(tOT,e4T)
_(hIT,tOT)
var lEU=_mz(z,'view',['catch:tap',69,'class',1],[],e,s,gg)
var aFU=_v()
_(lEU,aFU)
if(_oz(z,71,e,s,gg)){aFU.wxVkey=1
}
else{aFU.wxVkey=2
var bIU=_mz(z,'aebi',['class',72,'isBlockImg',1,'src',2,'webpConf',3],[],e,s,gg)
_(aFU,bIU)
var tGU=_v()
_(aFU,tGU)
if(_oz(z,76,e,s,gg)){tGU.wxVkey=1
}
var eHU=_v()
_(aFU,eHU)
if(_oz(z,77,e,s,gg)){eHU.wxVkey=1
}
var oJU=_mz(z,'aebi',['catch:tap',78,'class',1,'isBlockImg',2,'src',3,'webpConf',4],[],e,s,gg)
_(aFU,oJU)
tGU.wxXCkey=1
eHU.wxXCkey=1
}
aFU.wxXCkey=1
aFU.wxXCkey=3
_(hIT,lEU)
oJT.wxXCkey=1
oJT.wxXCkey=3
cKT.wxXCkey=1
cKT.wxXCkey=3
_(cHT,hIT)
_(r,cHT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/c89f.wxml'] = [$gwx43_XC_39, './asyncPackages/standardLanding/c89f.wxml'];else __wxAppCode__['asyncPackages/standardLanding/c89f.wxml'] = $gwx43_XC_39( './asyncPackages/standardLanding/c89f.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/c89f";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/c89f.js";define("asyncPackages/standardLanding/c89f.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(t)(new function(){this.methods={popFinish:function(){this.triggerEvent("popFinish"),this.setData({show:!1})},activeClick:function(t){this.triggerEvent("activeClick",t)},onCouponCountDown:function(){}},this.properties={show:{type:Boolean},popData:{type:Object}},this.data={img45:{width:"45rpx",height:"45rpx"},img38:{width:"38rpx",height:"38rpx"}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/c89f.js'});require("asyncPackages/standardLanding/c89f.js");$gwx43_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_40 || [];
function gz$gwx43_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item-container'])
Z([[7],[3,'couponStyle']])
Z([[2,'!'],[[7],[3,'showDetails']]])
Z([[6],[[7],[3,'current']],[3,'fresh']])
Z([3,'coupon-right-top-tag'])
Z([3,'https://p1.meituan.net/travelcube/5f6e30c9e6fd9dc981633f2a5ab741809834.png'])
Z([[9],[[8],'width',[1,'62rpx']],[[8],'height',[1,'62rpx']]])
Z([3,'coupon-body'])
Z([3,'coupon-left'])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[[6],[[6],[[7],[3,'current']],[3,'couponGoodInfoList']],[3,'length']]])
Z([3,'goodsIndex'])
Z([3,'goodsItem'])
Z([[6],[[7],[3,'current']],[3,'couponGoodInfoList']])
Z(z[10])
Z([[2,'<='],[[7],[3,'goodsIndex']],[1,2]])
Z([3,'clickGoods'])
Z([[6],[[7],[3,'goodsItem']],[3,'skuId']])
Z([3,'margin-right: 12rpx; border-radius: 12rpx;'])
Z([[6],[[7],[3,'goodsItem']],[3,'image']])
Z([[9],[[8],'width',[1,'150rpx']],[[8],'height',[1,'150rpx']]])
Z([3,'showCouponDetail'])
Z([3,'coupon-details-des coupon-text-common g-font-normal g-text-5'])
Z([[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']],[[2,'<='],[[6],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']],[3,'length']],[[7],[3,'ruleOrderItemDetailNums']]]]])
Z([a,[3,'margin-left: 8rpx; '],[[2,'?:'],[[7],[3,'showDetails']],[1,'transform: rotate(0deg);'],[1,'transform: rotate(180deg);']]])
Z([3,'https://p0.meituan.net/mpe/9b278258381186522d8994e2daaa0b0c534.png'])
Z([[9],[[8],'width',[1,'16rpx']],[[8],'height',[1,'16rpx']]])
Z([3,'coupon-right'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'current']],[3,'platformType']],[1,2]],[[2,'==='],[[6],[[7],[3,'current']],[3,'platformType']],[1,'MERCHANT']]])
Z([3,'coupon-tag'])
Z([3,'https://p0.meituan.net/travelcube/d1603a95d548b14296ef564912db59e48751.png'])
Z([[9],[[8],'width',[1,'108rpx']],[[8],'height',[1,'36rpx']]])
Z([[6],[[7],[3,'current']],[3,'tagContent']])
Z(z[29])
Z(z[32])
Z([[9],[[8],'width',[1,'104rpx']],[[8],'height',[1,'30rpx']]])
Z([[6],[[7],[3,'current']],[3,'alienationCoupon']])
Z(z[29])
Z([3,'https://p0.meituan.net/travelcube/04cde4eba7ccf87eeb2c078f90ee7e4f7031.png'])
Z([[9],[[8],'width',[1,'104rpx']],[[8],'height',[1,'30rpx']]])
Z([3,'amount-body'])
Z([a,[3,'amount-info '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'CAN_ASSIGN']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]]],[1,'gray-color'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'AMOUNT']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'getDecimalSection']],[[5],[[6],[[7],[3,'current']],[3,'reducePrice']]]])
Z([[2,'==='],[[6],[[7],[3,'current']],[3,'reducePriceType']],[[6],[[7],[3,'ReducePriceTypeEnum']],[3,'DISCOUNT']]])
Z([[6],[[7],[3,'current']],[3,'priceLimit']])
Z([[2,'&&'],[[6],[[7],[3,'current']],[3,'btnLabel']],[[2,'||'],[[7],[3,'isUseValid']],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'NO_STOCK']]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_USED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'EXPIRED']]]],[[2,'!=='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'INVALID']]]]]])
Z([[6],[[7],[3,'current']],[3,'gatherTip']])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseValid']]],[[2,'==='],[[6],[[7],[3,'current']],[3,'couponStatus']],[[6],[[7],[3,'CouponStatusEnum']],[3,'HAS_ASSIGNED']]]],[[2,'&&'],[[7],[3,'isUseValid']],[[2,'==='],[[6],[[7],[3,'current']],[3,'status']],[[6],[[7],[3,'COUPONSTATUS']],[3,'VALID_NOUSE']]]]])
Z([3,'coupon-received-img'])
Z([3,'https://img.meituan.net/groceryapi/cc1f685d1da18764b7058f1e989683e18810.png'])
Z([[9],[[8],'width',[1,'81rpx']],[[8],'height',[1,'66rpx']]])
Z([[2,'&&'],[[7],[3,'showDetails']],[[2,'||'],[[6],[[7],[3,'current']],[3,'ruleDetails']],[[6],[[7],[3,'current']],[3,'ruleOrderItemDetail']]]])
Z(z[22])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'current']],[3,'valid']]],[[6],[[7],[3,'current']],[3,'limit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_40=true;
var x=['./asyncPackages/standardLanding/d018.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_40_1()
var oLU=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fMU=_v()
_(oLU,fMU)
if(_oz(z,2,e,s,gg)){fMU.wxVkey=1
}
var cNU=_v()
_(oLU,cNU)
if(_oz(z,3,e,s,gg)){cNU.wxVkey=1
var cQU=_mz(z,'aebi',['class',4,'src',1,'webpConf',2],[],e,s,gg)
_(cNU,cQU)
}
var oRU=_n('view')
_rz(z,oRU,'class',7,e,s,gg)
var lSU=_n('view')
_rz(z,lSU,'class',8,e,s,gg)
var aTU=_v()
_(lSU,aTU)
if(_oz(z,9,e,s,gg)){aTU.wxVkey=1
var tUU=_v()
_(aTU,tUU)
var eVU=function(oXU,bWU,xYU,gg){
var f1U=_v()
_(xYU,f1U)
if(_oz(z,14,oXU,bWU,gg)){f1U.wxVkey=1
var c2U=_mz(z,'aebi',['isBlockImg',-1,'catch:tap',15,'data-skuId',1,'externalStyle',2,'src',3,'webpConf',4],[],oXU,bWU,gg)
_(f1U,c2U)
}
f1U.wxXCkey=1
f1U.wxXCkey=3
return xYU
}
tUU.wxXCkey=4
_2z(z,12,eVU,e,s,gg,tUU,'goodsItem','goodsIndex','goodsIndex')
}
var h3U=_mz(z,'view',['catch:tap',20,'class',1,'data-ruleOrderItemDetail',2],[],e,s,gg)
var o4U=_v()
_(h3U,o4U)
if(_oz(z,23,e,s,gg)){o4U.wxVkey=1
var c5U=_mz(z,'aebi',['externalStyle',24,'src',1,'webpConf',2],[],e,s,gg)
_(o4U,c5U)
}
o4U.wxXCkey=1
o4U.wxXCkey=3
_(lSU,h3U)
aTU.wxXCkey=1
aTU.wxXCkey=3
_(oRU,lSU)
var o6U=_n('view')
_rz(z,o6U,'class',27,e,s,gg)
var l7U=_v()
_(o6U,l7U)
if(_oz(z,28,e,s,gg)){l7U.wxVkey=1
var oBV=_mz(z,'aebi',['isBlockImg',-1,'class',29,'src',1,'webpConf',2],[],e,s,gg)
_(l7U,oBV)
}
var a8U=_v()
_(o6U,a8U)
if(_oz(z,32,e,s,gg)){a8U.wxVkey=1
var xCV=_mz(z,'aebi',['isBlockImg',-1,'class',33,'src',1,'webpConf',2],[],e,s,gg)
_(a8U,xCV)
}
var t9U=_v()
_(o6U,t9U)
if(_oz(z,36,e,s,gg)){t9U.wxVkey=1
var oDV=_mz(z,'aebi',['isBlockImg',-1,'class',37,'src',1,'webpConf',2],[],e,s,gg)
_(t9U,oDV)
}
var fEV=_n('view')
_rz(z,fEV,'class',40,e,s,gg)
var hGV=_n('view')
_rz(z,hGV,'class',41,e,s,gg)
var oHV=_v()
_(hGV,oHV)
if(_oz(z,42,e,s,gg)){oHV.wxVkey=1
}
var cIV=_v()
_(hGV,cIV)
if(_oz(z,43,e,s,gg)){cIV.wxVkey=1
}
var oJV=_v()
_(hGV,oJV)
if(_oz(z,44,e,s,gg)){oJV.wxVkey=1
}
oHV.wxXCkey=1
cIV.wxXCkey=1
oJV.wxXCkey=1
_(fEV,hGV)
var cFV=_v()
_(fEV,cFV)
if(_oz(z,45,e,s,gg)){cFV.wxVkey=1
}
cFV.wxXCkey=1
_(o6U,fEV)
var e0U=_v()
_(o6U,e0U)
if(_oz(z,46,e,s,gg)){e0U.wxVkey=1
var lKV=_v()
_(e0U,lKV)
if(_oz(z,47,e,s,gg)){lKV.wxVkey=1
}
lKV.wxXCkey=1
}
var bAV=_v()
_(o6U,bAV)
if(_oz(z,48,e,s,gg)){bAV.wxVkey=1
var aLV=_mz(z,'aebi',['isBlockImg',-1,'class',49,'src',1,'webpConf',2],[],e,s,gg)
_(bAV,aLV)
}
l7U.wxXCkey=1
l7U.wxXCkey=3
a8U.wxXCkey=1
a8U.wxXCkey=3
t9U.wxXCkey=1
t9U.wxXCkey=3
e0U.wxXCkey=1
bAV.wxXCkey=1
bAV.wxXCkey=3
_(oRU,o6U)
_(oLU,oRU)
var hOU=_v()
_(oLU,hOU)
if(_oz(z,52,e,s,gg)){hOU.wxVkey=1
var tMV=_v()
_(hOU,tMV)
if(_oz(z,53,e,s,gg)){tMV.wxVkey=1
}
tMV.wxXCkey=1
}
var oPU=_v()
_(oLU,oPU)
if(_oz(z,54,e,s,gg)){oPU.wxVkey=1
}
fMU.wxXCkey=1
cNU.wxXCkey=1
cNU.wxXCkey=3
hOU.wxXCkey=1
oPU.wxXCkey=1
_(r,oLU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d018.wxml'] = [$gwx43_XC_40, './asyncPackages/standardLanding/d018.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d018.wxml'] = $gwx43_XC_40( './asyncPackages/standardLanding/d018.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/d018";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/d018.js";define("asyncPackages/standardLanding/d018.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=require("./24f9.js"),i=require("./3b36.js"),o=(e().yx_req("./b8a1.js")(t),e());(0,r.defineComponent)({properties:{isUseValid:{type:Boolean,value:!0},current:{type:Object,value:{}},couponStyle:{type:String,value:""},index:Number},data:{CouponStatusEnum:i.CouponStatusEnum,ReducePriceTypeEnum:i.ReducePriceTypeEnum,COUPONSTATUS:i.COUPONSTATUS,showDetails:!1,ruleOrderItemDetailNums:i.ruleOrderItemDetailNums},methods:{showCouponDetail:function(e){var t=e.currentTarget.dataset.ruleorderitemdetail;if(!(t&&t.length<=i.ruleOrderItemDetailNums)){var r=!this.data.showDetails;this.setData({showDetails:r}),this.triggerEvent("clickDetails")}},onButtonTap:function(){this.triggerEvent("onButtonTap")},clickGoods:function(e){var t=e.currentTarget.dataset.skuid;o.$router.goto("igrocery://www.grocery.com/detail",{originalPoiId:o.$poi.getPoiId(),poiIdStr_originalPoiId:o.$poiIdStr,skuId:t})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/d018.js'});require("asyncPackages/standardLanding/d018.js");$gwx43_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_41 || [];
function gz$gwx43_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gbc_grocery_exhibition_popup_customized_animate_sku'])
Z([3,'handlePopupAction'])
Z([[7],[3,'dyProps']])
Z([3,'gbc_grocery_exhibition_popup_customized_four_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_customized_six_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_customized_three_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_customized_two_sku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_toupin'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_newonepic'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_new_customer_coupon'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_new_customer_package'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_new_customer_skus'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_newer_encore'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_pre_payment'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_sell_out'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_sudoku'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_sudoku_result'])
Z(z[1])
Z(z[2])
Z([3,'gbc_grocery_exhibition_popup_marketing_red_packet'])
Z(z[1])
Z(z[2])
Z([[10],[[8],'dyProps',[[7],[3,'dyProps']]]])
Z([[7],[3,'dyKey']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_41=true;
var x=['./asyncPackages/standardLanding/d424.wxml'];d_[x[0]]={}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_animate_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_animate_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'eefa',['bind:popupAction',1,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_four_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_four_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'cida',['bind:popupAction',4,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_six_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_six_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'agea',['bind:popupAction',7,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_three_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_three_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'bgdf',['bind:popupAction',10,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_customized_two_sku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_customized_two_sku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'acig',['bind:popupAction',13,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_toupin"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_toupin'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'cjcb',['bind:popupAction',16,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_newonepic"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_newonepic'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'fbbf',['bind:popupAction',19,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_new_customer_coupon"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_new_customer_coupon'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'dafe',['bind:popupAction',22,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_new_customer_package"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_new_customer_package'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'bacb',['bind:popupAction',25,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_new_customer_skus"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_new_customer_skus'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'adcf',['bind:popupAction',28,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_newer_encore"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_newer_encore'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'eebi',['bind:popupAction',31,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_pre_payment"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_pre_payment'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'aaeh',['bind:popupAction',34,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_sell_out"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_sell_out'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'ijdc',['bind:popupAction',37,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_sudoku"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_sudoku'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'bjic',['bind:popupAction',40,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_sudoku_result"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_sudoku_result'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'aeef',['bind:popupAction',43,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["gbc_grocery_exhibition_popup_marketing_red_packet"]=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var b=x[0]+':gbc_grocery_exhibition_popup_marketing_red_packet'
r.wxVkey=b
gg.f=$gdc(f_["./asyncPackages/standardLanding/d424.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'fcif',['bind:popupAction',46,'dyProps',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_41_1()
var bOV=_v()
_(r,bOV)
var oPV=_oz(z,49,e,s,gg)
var xQV=_gd(x[0],oPV,e_,d_)
if(xQV){
var oRV=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
bOV.wxXCkey=3
xQV(oRV,oRV,bOV,gg)
gg.f=cur_globalf
}
else _w(oPV,x[0],1,2235)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d424.wxml'] = [$gwx43_XC_41, './asyncPackages/standardLanding/d424.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d424.wxml'] = $gwx43_XC_41( './asyncPackages/standardLanding/d424.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/d424";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/d424.js";define("asyncPackages/standardLanding/d424.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.Component;getApp().yx_req("./b8a1.js")(e)({properties:{dyKey:String,dyProps:Object},methods:{handlePopupAction:function(e){var t=e.detail;this.triggerEvent("popupAction",t)}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/d424.js'});require("asyncPackages/standardLanding/d424.js");$gwx43_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_42 || [];
function gz$gwx43_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'popData']],[3,'activityName']],[1,'FREE_ORDER']])
Z([3,'popFinish'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z([[7],[3,'show']])
Z(z[3])
Z([3,'center'])
Z([3,'100'])
Z([3,'draw-pop'])
Z([3,'draw-pop__bg'])
Z([[2,'||'],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p1.meituan.net/mallimgs/c93e4507164f196f1c3660dfddac2606688282.png']])
Z([[9],[[8],'width',[1,'690rpx']],[[8],'height',[1,'1023rpx']]])
Z([3,'item'])
Z([[7],[3,'drawData']])
Z([3,'index'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isbtn']]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'faceimg']],[1,'normal-emoji'],[1,'packet-emoji']])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[9],[[8],'width',[1,'78rpx']],[[8],'height',[1,'78rpx']]])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[4])
Z(z[11])
Z(z[3])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z([[2,'?:'],[[6],[[7],[3,'popData']],[3,'bgPic']],[[6],[[7],[3,'popData']],[3,'bgPic']],[1,'https://p0.meituan.net/mallimgs/cdf3e6e629b2e6e497e7e2d4cf348303574810.png']])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_42=true;
var x=['./asyncPackages/standardLanding/d5ef.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_42_1()
var cTV=_v()
_(r,cTV)
if(_oz(z,0,e,s,gg)){cTV.wxVkey=1
var hUV=_mz(z,'agde',['bindclose',1,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var oVV=_n('view')
_rz(z,oVV,'class',15,e,s,gg)
var cWV=_mz(z,'aebi',['class',16,'src',1,'webpConf',2],[],e,s,gg)
_(oVV,cWV)
var oXV=_v()
_(oVV,oXV)
var lYV=function(t1V,aZV,e2V,gg){
var o4V=_v()
_(e2V,o4V)
if(_oz(z,22,t1V,aZV,gg)){o4V.wxVkey=1
var x5V=_mz(z,'aebi',['class',23,'src',1,'webpConf',2],[],t1V,aZV,gg)
_(o4V,x5V)
}
else{o4V.wxVkey=2
}
o4V.wxXCkey=1
o4V.wxXCkey=3
return e2V
}
oXV.wxXCkey=4
_2z(z,20,lYV,e,s,gg,oXV,'item','index','index')
_(hUV,oVV)
_(cTV,hUV)
}
else{cTV.wxVkey=2
var o6V=_mz(z,'agde',['bindclose',26,'closeBtnStyle',1,'closeOnClickMask',2,'containerStyle',3,'customIpxBarColor',4,'isCatchTouchMove',5,'isFullScreen',6,'isShowIpxBar',7,'mask',8,'maskStyle',9,'show',10,'showCloseButton',11,'type',12,'zIndex',13],[],e,s,gg)
var f7V=_n('view')
_rz(z,f7V,'class',40,e,s,gg)
var c8V=_mz(z,'aebi',['class',41,'src',1,'webpConf',2],[],e,s,gg)
_(f7V,c8V)
var h9V=_v()
_(f7V,h9V)
var o0V=function(oBW,cAW,lCW,gg){
var tEW=_v()
_(lCW,tEW)
if(_oz(z,47,oBW,cAW,gg)){tEW.wxVkey=1
var eFW=_mz(z,'aebi',['class',48,'src',1,'webpConf',2],[],oBW,cAW,gg)
_(tEW,eFW)
}
else{tEW.wxVkey=2
}
tEW.wxXCkey=1
tEW.wxXCkey=3
return lCW
}
h9V.wxXCkey=4
_2z(z,45,o0V,e,s,gg,h9V,'item','index','index')
_(o6V,f7V)
_(cTV,o6V)
}
cTV.wxXCkey=1
cTV.wxXCkey=3
cTV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/d5ef.wxml'] = [$gwx43_XC_42, './asyncPackages/standardLanding/d5ef.wxml'];else __wxAppCode__['asyncPackages/standardLanding/d5ef.wxml'] = $gwx43_XC_42( './asyncPackages/standardLanding/d5ef.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/d5ef";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/d5ef.js";define("asyncPackages/standardLanding/d5ef.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(require("./0748.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/d5ef.js'});require("asyncPackages/standardLanding/d5ef.js");$gwx43_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_43 || [];
function gz$gwx43_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([[2,'?:'],[[7],[3,'oneCoupon']],[1,'top:-42rpx;right:60rpx;'],[1,'top: 48rpx;right:6rpx;']])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([[7],[3,'oneCoupon']])
Z([3,'pop-content'])
Z([3,'couponWrapper'])
Z([3,'popJump'])
Z([3,'couponImg'])
Z([3,'https://p0.meituan.net/mpe/9d0238283c0d43fb3f018aa30b5aab23101734.png'])
Z([[9],[[8],'width',[1,'610rpx']],[[8],'height',[1,'206rpx']]])
Z([3,'onCouponCountDown'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'decayTime']],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'decayTime']],[[6],[[6],[[7],[3,'popData']],[3,'coupon']],[3,'expireTime']]])
Z(z[5])
Z([3,'index-wheelResult'])
Z([3,'activeClick'])
Z([3,'btnWrapper'])
Z(z[17])
Z([3,'btnBg'])
Z([3,'https://p0.meituan.net/mpe/4e7959e9a6dceaf159b6f9a266ca51e144637.png'])
Z([[9],[[8],'width',[1,'540rpx']],[[8],'height',[1,'98rpx']]])
Z([3,'pop-content two-coupon'])
Z([3,'coupon-popup-bg'])
Z([3,'https://img.meituan.net/groceryimages/ea093fdb08771c6d5a9521a625136546257041.png'])
Z([[9],[[8],'width',[1,'572rpx']],[[8],'height',[1,'690rpx']]])
Z([3,'couponItem'])
Z([[6],[[7],[3,'popData']],[3,'couponList']])
Z([3,'coupon-bg'])
Z([3,'https://img.meituan.net/groceryimages/2e5869f5ac7ef28aebd825c492d4f91a3014.png'])
Z([[9],[[8],'width',[1,'530rpx']],[[8],'height',[1,'130rpx']]])
Z(z[25])
Z([3,'coupon-btn'])
Z([3,'https://img.meituan.net/groceryimages/5fe80696f62e4be2eb5800baa0f9756e22172.png'])
Z([[9],[[8],'width',[1,'530rpx']],[[8],'height',[1,'120rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_43=true;
var x=['./asyncPackages/standardLanding/e023.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_43_1()
var oHW=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var xIW=_v()
_(oHW,xIW)
if(_oz(z,14,e,s,gg)){xIW.wxVkey=1
var oJW=_n('view')
_rz(z,oJW,'class',15,e,s,gg)
var fKW=_n('view')
_rz(z,fKW,'class',16,e,s,gg)
var cLW=_mz(z,'aebi',['bindtap',17,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(fKW,cLW)
var hMW=_mz(z,'ejff',['bind:countEnd',21,'endTime',1,'isUseEndSeconds',2,'scene',3],[],e,s,gg)
_(fKW,hMW)
_(oJW,fKW)
var oNW=_mz(z,'view',['catch:tap',25,'class',1],[],e,s,gg)
var cOW=_mz(z,'aebi',['bindtap',27,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(oNW,cOW)
_(oJW,oNW)
_(xIW,oJW)
}
else{xIW.wxVkey=2
var oPW=_n('view')
_rz(z,oPW,'class',31,e,s,gg)
var lQW=_mz(z,'aebi',['class',32,'src',1,'webpConf',2],[],e,s,gg)
_(oPW,lQW)
var aRW=_v()
_(oPW,aRW)
var tSW=function(bUW,eTW,oVW,gg){
var oXW=_mz(z,'aebi',['class',37,'src',1,'webpConf',2],[],bUW,eTW,gg)
_(oVW,oXW)
return oVW
}
aRW.wxXCkey=4
_2z(z,36,tSW,e,s,gg,aRW,'couponItem','index','')
var fYW=_mz(z,'view',['catch:tap',40,'class',1],[],e,s,gg)
var cZW=_mz(z,'aebi',['isBlockImg',-1,'src',42,'webpConf',1],[],e,s,gg)
_(fYW,cZW)
_(oPW,fYW)
_(xIW,oPW)
}
xIW.wxXCkey=1
xIW.wxXCkey=3
xIW.wxXCkey=3
_(r,oHW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/e023.wxml'] = [$gwx43_XC_43, './asyncPackages/standardLanding/e023.wxml'];else __wxAppCode__['asyncPackages/standardLanding/e023.wxml'] = $gwx43_XC_43( './asyncPackages/standardLanding/e023.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/e023";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/e023.js";define("asyncPackages/standardLanding/e023.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(e().yx_req("./f1ab.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/e023.js'});require("asyncPackages/standardLanding/e023.js");$gwx43_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_44 || [];
function gz$gwx43_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top:0;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'pop-content'])
Z([3,'margin-top:94rpx;'])
Z([[6],[[6],[[7],[3,'popData']],[3,'extText']],[3,'userIconList']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([3,'avatar-item'])
Z([3,'border-radius: 50%; border: 4rpx solid #fff'])
Z(z[2])
Z([[7],[3,'item']])
Z([[12],[[6],[[7],[3,'mod']],[3,'calItemIndex']],[[5],[[7],[3,'index']]]])
Z([[9],[[8],'width',[1,'80rpx']],[[8],'height',[1,'80rpx']]])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'waitPayDeadLineTime']])
Z(z[5])
Z([3,'pre-payment-popup'])
Z([[2,'==='],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'sku-img-big'])
Z([3,'border-radius: 6rpx;'])
Z(z[2])
Z([[6],[[6],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[1,0]],[3,'skuPic']],[3,'picUrl']])
Z(z[22])
Z([[9],[[8],'width',[1,'120rpx']],[[8],'height',[1,'120rpx']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'popData']],[3,'skuBaseList']],[3,'length']],[1,1]])
Z([3,'scroll-view'])
Z(z[2])
Z(z[2])
Z([3,'item'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([3,'scroll-img'])
Z([3,'border-radius: 8rpx;'])
Z(z[2])
Z([[6],[[6],[[7],[3,'item']],[3,'skuPic']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'160rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_44=true;
var x=['./asyncPackages/standardLanding/e2f8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_44_1()
var o2W=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'type',11,'zIndex',12],[],e,s,gg)
var c3W=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var a6W=_v()
_(c3W,a6W)
var t7W=function(b9W,e8W,o0W,gg){
var oBX=_v()
_(o0W,oBX)
if(_oz(z,17,b9W,e8W,gg)){oBX.wxVkey=1
var fCX=_mz(z,'aebi',['class',18,'externalStyle',1,'isBlockImg',2,'src',3,'style',4,'webpConf',5],[],b9W,e8W,gg)
_(oBX,fCX)
}
oBX.wxXCkey=1
oBX.wxXCkey=3
return o0W
}
a6W.wxXCkey=4
_2z(z,16,t7W,e,s,gg,a6W,'item','index','')
var cDX=_mz(z,'ejff',['endTime',24,'isUseEndSeconds',1,'scene',2],[],e,s,gg)
_(c3W,cDX)
var o4W=_v()
_(c3W,o4W)
if(_oz(z,27,e,s,gg)){o4W.wxVkey=1
var hEX=_mz(z,'aebi',['class',28,'externalStyle',1,'isBlockImg',2,'src',3,'style',4,'webpConf',5],[],e,s,gg)
_(o4W,hEX)
}
var l5W=_v()
_(c3W,l5W)
if(_oz(z,34,e,s,gg)){l5W.wxVkey=1
var oFX=_mz(z,'scroll-view',['class',35,'scrollWithAnimation',1,'scrollX',2],[],e,s,gg)
var cGX=_v()
_(oFX,cGX)
var oHX=function(aJX,lIX,tKX,gg){
var bMX=_mz(z,'aebi',['class',40,'externalStyle',1,'isBlockImg',2,'src',3,'webpConf',4],[],aJX,lIX,gg)
_(tKX,bMX)
return tKX
}
cGX.wxXCkey=4
_2z(z,39,oHX,e,s,gg,cGX,'item','index','')
_(l5W,oFX)
}
o4W.wxXCkey=1
o4W.wxXCkey=3
l5W.wxXCkey=1
l5W.wxXCkey=3
_(o2W,c3W)
_(r,o2W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/e2f8.wxml'] = [$gwx43_XC_44, './asyncPackages/standardLanding/e2f8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/e2f8.wxml'] = $gwx43_XC_44( './asyncPackages/standardLanding/e2f8.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/e2f8";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/e2f8.js";define("asyncPackages/standardLanding/e2f8.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p=require("./_api.js").qw.getApp,t=p().yx_req("./1838.js"),o=t(p().yx_req("./8e21.js")),e=require("./d61a.js"),i=p().yx_req("./ec3a.js");(0,t(require("./2014.js")).default)({methods:{observerDy:function(p){p.popData=(0,o.default)({},p.popData),this.popData=p.popData,this.popupIndex=p.popupIndex,this.setData({show:!0,popData:p.popData}),this.triggerEvent("popupAction",{type:e.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:"待支付-1",module_index_id:this.popupIndex,index_id:-999}}})},activeClick:function(p){var t,o,n=this;this.triggerEvent("popupAction",{type:e.PopupFlowAction.ActiveClick,ext:{action:function(){if((0,i.getSceneId)()!==e.SCENEID.grouperLanding&&n.popData.jumpUrl){var p=n.popData.jumpUrl;n.triggerEvent("popupAction",{type:e.PopupFlowAction.Jump,ext:{url:p}})}else n.triggerEvent("popupAction",{type:e.PopupFlowAction.Finish})},from:(null==(t=p.target)||null==(o=t.dataset)?void 0:o.from)||"",lxData:{popup_type:"待支付-1",module_index_id:this.popupIndex,index_id:-999}}})},closePop:function(){var p=this;this.setData({show:!1},(function(){p.triggerEvent("popupAction",{type:e.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:e.PopupFlowAction.Finish})}}})}))},onSkuImgLoad:function(){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/e2f8.js'});require("asyncPackages/standardLanding/e2f8.js");$gwx43_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_45 || [];
function gz$gwx43_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePop'])
Z([3,'top: 48rpx;right: 20rpx;'])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'base-pop'])
Z(z[3])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z([[9],[[8],'width',[1,'624rpx']],[[8],'height',[1,'824rpx']]])
Z([3,'index'])
Z([[6],[[7],[3,'popData']],[3,'skuBaseList']])
Z([[10],[[9],[[9],[[8],'sku',[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'skuStyle',[[12],[[6],[[7],[3,'tool']],[3,'calSkuStyle']],[[5]]]]]])
Z([3,'skuCard'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_45=true;
var x=['./asyncPackages/standardLanding/e789.wxml','./aa0d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_45_1()
var xOX=e_[x[0]].i
_ai(xOX,x[1],e_,x[0],1,1)
var oPX=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'show',1,'showCloseButton',2,'type',3],[],e,s,gg)
var fQX=_n('view')
_rz(z,fQX,'class',5,e,s,gg)
var cRX=_mz(z,'aebi',['isBlockImg',6,'src',1,'webpConf',2],[],e,s,gg)
_(fQX,cRX)
var hSX=_v()
_(fQX,hSX)
var oTX=function(oVX,cUX,lWX,gg){
var eZX=_v()
_(lWX,eZX)
var b1X=_oz(z,12,oVX,cUX,gg)
var o2X=_gd(x[0],b1X,e_,d_)
if(o2X){
var x3X=_1z(z,11,oVX,cUX,gg) || {}
var cur_globalf=gg.f
eZX.wxXCkey=3
o2X(x3X,x3X,eZX,gg)
gg.f=cur_globalf
}
else _w(b1X,x[0],1,488)
var tYX=_v()
_(lWX,tYX)
if(_oz(z,13,oVX,cUX,gg)){tYX.wxVkey=1
}
tYX.wxXCkey=1
return lWX
}
hSX.wxXCkey=2
_2z(z,10,oTX,e,s,gg,hSX,'item','index','')
_(oPX,fQX)
_(r,oPX)
xOX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/e789.wxml'] = [$gwx43_XC_45, './asyncPackages/standardLanding/e789.wxml'];else __wxAppCode__['asyncPackages/standardLanding/e789.wxml'] = $gwx43_XC_45( './asyncPackages/standardLanding/e789.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/e789";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/e789.js";define("asyncPackages/standardLanding/e789.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var p=require("./_api.js").qw.getApp,t=p().yx_req("./1838.js"),e=t(p().yx_req("./8e21.js")),o=require("./1e23.js"),i=require("./d61a.js");(0,t(require("./2014.js")).default)({data:{popContentStyle:""},methods:{observerDy:function(p){p.popData=(0,e.default)({ext:{picModuleType:1}},p.popData),this.popData=p.popData,this.popupIndex=p.popupIndex,this.popData&&this.popData.bgPic&&this.popData.skuBaseList?(this.setData({show:!0,popData:this.popData}),this.triggerEvent("popupAction",{type:i.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:0}}})):this.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},activeClick:function(p){var t,e,a=this,n=p.currentTarget.dataset.idx,u=void 0===n?-999:n;this.triggerEvent("popupAction",{type:i.PopupFlowAction.ActiveClick,ext:{action:function(){if(a.popupIndex<a.popData.maxLength)a.triggerEvent("popupAction",{type:i.PopupFlowAction.Next});else if(a.popData.jumpUrl){var p=(0,o.parseJumpUrl)(a.popData);a.triggerEvent("popupAction",{type:i.PopupFlowAction.Jump,ext:{url:p}})}else a.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})},from:(null==(t=p.target)||null==(e=t.dataset)?void 0:e.from)||"",lxData:{popup_type:this.popData.ext.picModuleType+1,module_index_id:this.popupIndex,index_id:u}}})},closePop:function(){var p=this;this.setData({show:!1},(function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Close,ext:{action:function(){p.triggerEvent("popupAction",{type:i.PopupFlowAction.Finish})}}})}))},onSkuImgLoad:function(){}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/e789.js'});require("asyncPackages/standardLanding/e789.js");$gwx43_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_46 || [];
function gz$gwx43_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([1,'top:-54rpx;'])
Z([1,true])
Z([3,'\x27\x27'])
Z([3,'#fff'])
Z([1,false])
Z(z[5])
Z(z[2])
Z(z[2])
Z(z[3])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'center'])
Z([3,'100'])
Z([3,'activeClick'])
Z([3,'bitc-image'])
Z([3,'image'])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'popData']],[[6],[[7],[3,'popData']],[3,'decayCouponVo']]],[[6],[[6],[[7],[3,'popData']],[3,'decayCouponVo']],[3,'bgPic']]],[1,'https://p1.meituan.net/travelcube/83d3d9e41083ee6eaddd261fe4427de1532429.png']])
Z([[7],[3,'webpConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_46=true;
var x=['./asyncPackages/standardLanding/ea36.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_46_1()
var f5X=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'closeOnClickMask',1,'containerStyle',2,'customIpxBarColor',3,'isCatchTouchMove',4,'isFullScreen',5,'isShowIpxBar',6,'mask',7,'maskStyle',8,'show',9,'showCloseButton',10,'showtype',11,'zIndex',12],[],e,s,gg)
var c6X=_mz(z,'aebi',['bindtap',14,'class',1,'customClass',2,'src',3,'webpConf',4],[],e,s,gg)
_(f5X,c6X)
_(r,f5X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/ea36.wxml'] = [$gwx43_XC_46, './asyncPackages/standardLanding/ea36.wxml'];else __wxAppCode__['asyncPackages/standardLanding/ea36.wxml'] = $gwx43_XC_46( './asyncPackages/standardLanding/ea36.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/ea36";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/ea36.js";define("asyncPackages/standardLanding/ea36.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,q=e().yx_req("./1838.js")(e().yx_req("./bb24.js"));e().yx_req("./b8a1.js")(r)(q.default);
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/ea36.js'});require("asyncPackages/standardLanding/ea36.js");$gwx43_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_47 || [];
function gz$gwx43_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popFinish'])
Z([3,'top:-96rpx;'])
Z([a,[3,'margin-top: '],[[7],[3,'menuButtonSafeHeight']],[3,'px']])
Z([[7],[3,'show']])
Z([1,true])
Z([3,'center'])
Z([3,'popClick'])
Z([3,'m_wrap'])
Z([[12],[[6],[[7],[3,'tool']],[3,'matchDeviceSize']],[[5],[[7],[3,'screenWidth']]]])
Z([3,'imageLoad'])
Z([3,'https://img.meituan.net/groceryapi/ea8b7280c2856e55baacd6d1dd06ea7018515.png'])
Z(z[4])
Z([3,'transparent'])
Z([3,'https://p0.meituan.net/mpe/6192332ee7c69c6cbae96e0e7a9f8a4753855.png'])
Z([[8],'isAuto',[1,true]])
Z([3,'m_animation'])
Z(z[9])
Z(z[10])
Z(z[4])
Z(z[12])
Z([[6],[[7],[3,'popData']],[3,'bgPic']])
Z(z[14])
Z([3,'m_user_info'])
Z(z[9])
Z([3,'m_avatar_img'])
Z(z[10])
Z(z[4])
Z(z[12])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'avatar']])
Z(z[14])
Z([[6],[[6],[[7],[3,'popData']],[3,'ext']],[3,'nickName']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_47=true;
var x=['./asyncPackages/standardLanding/f7b8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_47_1()
var o8X=_mz(z,'agde',['bindclose',0,'closeBtnStyle',1,'containerStyle',1,'show',2,'showCloseButton',3,'type',4],[],e,s,gg)
var c9X=_mz(z,'view',['bindtap',6,'class',1,'style',2],[],e,s,gg)
var o0X=_mz(z,'aebi',['bindload',9,'customPlaceholder',1,'isBlockImg',2,'pbgColor',3,'src',4,'webpConf',5],[],e,s,gg)
_(c9X,o0X)
var lAY=_n('view')
_rz(z,lAY,'class',15,e,s,gg)
var aBY=_mz(z,'aebi',['bindload',16,'customPlaceholder',1,'isBlockImg',2,'pbgColor',3,'src',4,'webpConf',5],[],e,s,gg)
_(lAY,aBY)
var tCY=_n('view')
_rz(z,tCY,'class',22,e,s,gg)
var bEY=_mz(z,'aebi',['bindload',23,'class',1,'customPlaceholder',2,'isBlockImg',3,'pbgColor',4,'src',5,'webpConf',6],[],e,s,gg)
_(tCY,bEY)
var eDY=_v()
_(tCY,eDY)
if(_oz(z,30,e,s,gg)){eDY.wxVkey=1
}
eDY.wxXCkey=1
_(lAY,tCY)
_(c9X,lAY)
_(o8X,c9X)
_(r,o8X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/f7b8.wxml'] = [$gwx43_XC_47, './asyncPackages/standardLanding/f7b8.wxml'];else __wxAppCode__['asyncPackages/standardLanding/f7b8.wxml'] = $gwx43_XC_47( './asyncPackages/standardLanding/f7b8.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/f7b8";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/f7b8.js";define("asyncPackages/standardLanding/f7b8.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,p,e,o,i,n,u=require("./_api.js").qw.getApp,a=u().yx_req("./1838.js")(require("./2014.js")),l=require("./d61a.js"),s=u().yx_req("./76a9.js");(0,a.default)({data:{show:!1,screenWidth:(null==(t=s)||null==(p=t.getSystemInfoSync())?void 0:p.screenWidth)||428,menuButtonSafeHeight:(null==(e=s)||null==(o=e.getMenuButtonBoundingClientRect())?void 0:o.height)||40+(null==(i=s)||null==(n=i.getMenuButtonBoundingClientRect())?void 0:n.top)||40},methods:{observerDy:function(t){var p=(t||{}).popData,e=void 0===p?{}:p;this.popData=t.popData,this.popupIndex=t.popupIndex,e.bgPic?(this.triggerEvent("popupAction",{type:l.PopupFlowAction.Show,ext:{popupKey:this.popData.templateKey+"-"+this.popupIndex,lxData:{popup_type:0,module_index_id:this.popupIndex,index_id:-999}}}),this.setData({show:!0,popData:e})):this.popFinish()},popFinish:function(){var t=this;this.triggerEvent("popupAction",{type:l.PopupFlowAction.Close,ext:{action:function(){t.triggerEvent("popupAction",{type:l.PopupFlowAction.Finish})}}})},popClick:function(t){var p=this;this.triggerEvent("popupAction",{type:l.PopupFlowAction.ActiveClick,ext:{action:function(){if(p.popupIndex<p.popData.maxLength)p.triggerEvent("popupAction",{type:l.PopupFlowAction.Next});else{var t,e,o=((null==(t=p.data)||null==(e=t.dyProps)?void 0:e.popData)||{}).jumpUrl;o?p.triggerEvent("popupAction",{type:l.PopupFlowAction.Jump,ext:{url:o}}):p.popFinish()}},from:1,lxData:{popup_type:0,module_index_id:this.popupIndex,index_id:-999}}})}}});
},{isPage:false,isComponent:true,currentFile:'asyncPackages/standardLanding/f7b8.js'});require("asyncPackages/standardLanding/f7b8.js");$gwx43_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_48 || [];
function gz$gwx43_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup-sender'])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_48=true;
var x=['./asyncPackages/standardLanding/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_48_1()
var xGY=_n('bbce')
_rz(z,xGY,'id',0,e,s,gg)
_(r,xGY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/index.wxml'] = [$gwx43_XC_48, './asyncPackages/standardLanding/index.wxml'];else __wxAppCode__['asyncPackages/standardLanding/index.wxml'] = $gwx43_XC_48( './asyncPackages/standardLanding/index.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/index";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/index.js";define("asyncPackages/standardLanding/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,(0,require("./_api.js").qw.getApp)().yx_req("./1838.js")(require("./ea03.js")).default)({data:{cardData:{}},onPoiInfoUpdated:function(){var e;null==(e=this.selectComponent("#popup-sender"))||e.init({method:"showPopupByScene",args:{sceneId:1}})}});
},{isPage:true,isComponent:true,currentFile:'asyncPackages/standardLanding/index.js'});require("asyncPackages/standardLanding/index.js");$gwx43_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_49 || [];
function gz$gwx43_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_49=true;
var x=['./asyncPackages/standardLanding/prefetcher.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncPackages/standardLanding/prefetcher.wxml'] = [$gwx43_XC_49, './asyncPackages/standardLanding/prefetcher.wxml'];else __wxAppCode__['asyncPackages/standardLanding/prefetcher.wxml'] = $gwx43_XC_49( './asyncPackages/standardLanding/prefetcher.wxml' );
	;__wxRoute = "asyncPackages/standardLanding/prefetcher";__wxRouteBegin = true;__wxAppCurrentFile__="asyncPackages/standardLanding/prefetcher.js";define("asyncPackages/standardLanding/prefetcher.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.Page;require("./8aff.js"),require("./eae0.js"),require("./49dd.js"),require("./dedf.js"),e({});
},{isPage:true,isComponent:true,currentFile:'asyncPackages/standardLanding/prefetcher.js'});require("asyncPackages/standardLanding/prefetcher.js");